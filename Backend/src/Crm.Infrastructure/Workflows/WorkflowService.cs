using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Crm.Application.Common.Interfaces;
using Crm.Application.Common.Interfaces.Workflows;
using Crm.Domain.Entities.Workflows;
using Crm.Domain.Enums;
using Crm.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;

namespace Crm.Infrastructure.Workflows;

public class WorkflowService : IWorkflowService
{
    private readonly ApplicationDbContext _context;
    private readonly IWorkflowRuleEvaluator _ruleEvaluator;
    private readonly IWorkflowActionDispatcher _actionDispatcher;
    private readonly ILogger<WorkflowService> _logger;

    public WorkflowService(
        ApplicationDbContext context,
        IWorkflowRuleEvaluator ruleEvaluator,
        IWorkflowActionDispatcher actionDispatcher,
        ILogger<WorkflowService> logger)
    {
        _context = context;
        _ruleEvaluator = ruleEvaluator;
        _actionDispatcher = actionDispatcher;
        _logger = logger;
    }

    public async Task EvaluateRulesAsync(EntityType targetEntity, TriggerEvent triggerEvent, Guid entityId, CancellationToken cancellationToken)
    {
        // 1. Fetch active rules matching the scenario
        var matchingRules = await _context.WorkflowRules
            .Include(r => r.Actions.OrderBy(a => a.ExecutionOrder))
            .Where(r => r.TargetEntity == targetEntity && r.TriggerOn == triggerEvent && r.IsActive)
            .ToListAsync(cancellationToken);

        if (!matchingRules.Any()) return;

        // 2. Fetch the actual Entity data from Context
        object? entityInstance = await FetchEntityInstance(targetEntity, entityId, cancellationToken);
        if (entityInstance == null)
        {
            _logger.LogWarning("Workflow triggered for missing Entity: {Id}", entityId);
            return;
        }

        // 3. Evaluate each rule
        foreach (var rule in matchingRules)
        {
            if (_ruleEvaluator.Evaluate(rule, entityInstance))
            {
                _logger.LogInformation("Workflow Rule matched: {RuleName}", rule.Name);
                
                // 4. Dispatch associated actions via the engine IN ORDER
                foreach (var action in rule.Actions)
                {
                    await _actionDispatcher.DispatchAsync(action, entityInstance, cancellationToken);
                }
            }
        }
    }

    private async Task<object?> FetchEntityInstance(EntityType type, Guid id, CancellationToken ct)
    {
        return type switch
        {
            EntityType.Lead => await _context.Leads.FindAsync(new object[] { id }, ct),
            EntityType.Account => await _context.Accounts.FindAsync(new object[] { id }, ct),
            EntityType.Opportunity => await _context.Opportunities.FindAsync(new object[] { id }, ct),
            EntityType.Contact => await _context.Contacts.FindAsync(new object[] { id }, ct),
            _ => null
        };
    }
}
