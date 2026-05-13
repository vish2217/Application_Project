using System;
using System.Collections.Generic;
using Crm.Domain.Common;
using Crm.Domain.Enums;

namespace Crm.Domain.Entities.Workflows;

public class WorkflowRule : Entity
{
    public string Name { get; private set; }
    public string? Description { get; private set; }
    public EntityType TargetEntity { get; private set; }
    public TriggerEvent TriggerOn { get; private set; }
    public bool IsActive { get; private set; }

    /// <summary>
    /// A JSON payload describing complex IF/THEN conditions
    /// e.g. {"field":"Amount", "operator":">", "value": 50000}
    /// </summary>
    public string? ConditionsJson { get; private set; }

    private readonly List<WorkflowAction> _actions = new();
    public IReadOnlyCollection<WorkflowAction> Actions => _actions.AsReadOnly();

    private WorkflowRule() { } // EF Core

    public static WorkflowRule Create(
        string name, 
        EntityType targetEntity, 
        TriggerEvent triggerOn, 
        string? description = null,
        string? conditionsJson = null)
    {
        return new WorkflowRule
        {
            Id = Guid.NewGuid(),
            Name = name,
            Description = description,
            TargetEntity = targetEntity,
            TriggerOn = triggerOn,
            IsActive = true,
            ConditionsJson = conditionsJson
        };
    }

    public void ToggleStatus(bool isActive)
    {
        IsActive = isActive;
    }
}
