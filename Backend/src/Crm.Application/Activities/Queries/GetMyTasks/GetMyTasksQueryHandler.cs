using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Crm.Application.Activities.Queries.GetActivities;
using Crm.Application.Common.Interfaces;
using Crm.Domain.Enums;
using MediatR;

namespace Crm.Application.Activities.Queries.GetMyTasks;

public class GetMyTasksQueryHandler : IRequestHandler<GetMyTasksQuery, List<ActivityDto>>
{
    private readonly IActivityRepository _activityRepository;
    private readonly ICurrentUserService _currentUser;

    public GetMyTasksQueryHandler(IActivityRepository activityRepository, ICurrentUserService currentUser)
    {
        _activityRepository = activityRepository;
        _currentUser = currentUser;
    }

    public async Task<List<ActivityDto>> Handle(GetMyTasksQuery request, CancellationToken cancellationToken)
    {
        var allActivities = await _activityRepository.GetAllAsync();
        var userId = _currentUser.UserId;

        return allActivities.AsQueryable()
            .Where(a => a.Type == ActivityType.Task && !a.IsCompleted)
            .Where(a => string.IsNullOrEmpty(userId) || a.CreatedBy == null || a.CreatedBy == userId)
            .OrderBy(a => a.DueDate)
            .Select(a => new ActivityDto
            {
                Id = a.Id,
                Subject = a.Subject,
                Description = a.Description,
                Type = a.Type,
                DueDate = a.DueDate,
                IsCompleted = a.IsCompleted,
                LeadId = a.LeadId,
                ContactId = a.ContactId,
                AccountId = a.AccountId,
                OpportunityId = a.OpportunityId,
                CreatedAt = a.CreatedAt,
                CreatedBy = a.CreatedBy
            })
            .ToList();
    }
}

