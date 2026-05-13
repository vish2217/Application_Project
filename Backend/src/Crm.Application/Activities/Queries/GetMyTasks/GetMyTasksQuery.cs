using System.Collections.Generic;
using Crm.Application.Activities.Queries.GetActivities;
using MediatR;

namespace Crm.Application.Activities.Queries.GetMyTasks;

public record GetMyTasksQuery : IRequest<List<ActivityDto>>
{
    // The handler will use ICurrentUserService or Context to get the current user,
    // but right now the project doesn't have an owner field on Activity or Tasks assigned to users.
    // For simplicity, we just return all tasks, or we can add AssigneeId to Activity in the future.
}
