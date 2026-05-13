using System;
using Crm.Domain.Common;
using Crm.Domain.Enums;

namespace Crm.Domain.Entities.Workflows;

public class WorkflowAction : Entity
{
    public Guid WorkflowRuleId { get; private set; }
    public ActionType Type { get; private set; }
    public int ExecutionOrder { get; private set; }

    /// <summary>
    /// JSON Configuration for the execution engine.
    /// Ex: If SendEmail -> {"templateId":"xyz", "to":"owner"}
    /// </summary>
    public string ConfigurationJson { get; private set; }

    public WorkflowRule Rule { get; private set; } = null!;

    private WorkflowAction() { } // EF Core

    public static WorkflowAction Create(Guid ruleId, ActionType type, int order, string configJson)
    {
        return new WorkflowAction
        {
            Id = Guid.NewGuid(),
            WorkflowRuleId = ruleId,
            Type = type,
            ExecutionOrder = order,
            ConfigurationJson = configJson
        };
    }
}
