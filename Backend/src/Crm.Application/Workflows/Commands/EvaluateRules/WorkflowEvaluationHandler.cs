using System.Threading;
using System.Threading.Tasks;
using Crm.Application.Common.Interfaces.Workflows;
using MediatR;
using Microsoft.Extensions.Logging;

namespace Crm.Application.Workflows.Commands.EvaluateRules;

public class WorkflowEvaluationHandler : INotificationHandler<EntityModifiedEvent>
{
    private readonly IWorkflowService _workflowService;
    private readonly ILogger<WorkflowEvaluationHandler> _logger;

    public WorkflowEvaluationHandler(IWorkflowService workflowService, ILogger<WorkflowEvaluationHandler> logger)
    {
        _workflowService = workflowService;
        _logger = logger;
    }

    public async Task Handle(EntityModifiedEvent notification, CancellationToken cancellationToken)
    {
        _logger.LogInformation("Evaluating Workflow Rules for {Entity} {EntityId} on event {Event}", 
            notification.TargetEntity, notification.EntityId, notification.TriggerEvent);
            
        // Delegate to the actual execution service
        await _workflowService.EvaluateRulesAsync(
            notification.TargetEntity, 
            notification.TriggerEvent, 
            notification.EntityId, 
            cancellationToken);
    }
}
