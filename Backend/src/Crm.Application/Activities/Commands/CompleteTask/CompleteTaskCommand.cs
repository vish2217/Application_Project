using System;
using MediatR;

namespace Crm.Application.Activities.Commands.CompleteTask;

public record CompleteTaskCommand : IRequest<Unit>
{
    public Guid ActivityId { get; init; }
}
