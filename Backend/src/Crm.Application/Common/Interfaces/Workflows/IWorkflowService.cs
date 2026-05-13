using System;
using System.Threading;
using System.Threading.Tasks;
using Crm.Domain.Enums;

namespace Crm.Application.Common.Interfaces.Workflows;

public interface IWorkflowService
{
    Task EvaluateRulesAsync(EntityType targetEntity, TriggerEvent triggerEvent, Guid entityId, CancellationToken cancellationToken);
}
