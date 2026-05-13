using System;
using Crm.Domain.Enums;
using MediatR;

namespace Crm.Application.Workflows.Commands.EvaluateRules;

public class EntityModifiedEvent : INotification
{
    public EntityType TargetEntity { get; }
    public TriggerEvent TriggerEvent { get; }
    public Guid EntityId { get; }

    public EntityModifiedEvent(EntityType targetEntity, TriggerEvent triggerEvent, Guid entityId)
    {
        TargetEntity = targetEntity;
        TriggerEvent = triggerEvent;
        EntityId = entityId;
    }
}
