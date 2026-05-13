using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Crm.Application.Common.Interfaces;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace Crm.Application.Activities.Queries.GetActivities;

public class GetActivitiesQueryHandler : IRequestHandler<GetActivitiesQuery, List<ActivityDto>>
{
    private readonly IActivityRepository _activityRepository;
    private readonly ICurrentUserService _currentUser;

    public GetActivitiesQueryHandler(IActivityRepository activityRepository, ICurrentUserService currentUser)
    {
        _activityRepository = activityRepository;
        _currentUser = currentUser;
    }

    public async Task<List<ActivityDto>> Handle(GetActivitiesQuery request, CancellationToken cancellationToken)
    {
        var allActivities = await _activityRepository.GetAllAsync();
        var query = allActivities.AsQueryable();

        // Filter activities by the currently logged-in user
        var userId = _currentUser.UserId;
        if (!string.IsNullOrEmpty(userId))
        {
            query = query.Where(a => a.CreatedBy == null || a.CreatedBy == userId);
        }

        if (request.LeadId.HasValue)
        {
            query = query.Where(a => a.LeadId == request.LeadId.Value);
        }
        else if (request.ContactId.HasValue)
        {
            query = query.Where(a => a.ContactId == request.ContactId.Value);
        }
        else if (request.AccountId.HasValue)
        {
            query = query.Where(a => a.AccountId == request.AccountId.Value);
        }
        else if (request.OpportunityId.HasValue)
        {
            query = query.Where(a => a.OpportunityId == request.OpportunityId.Value);
        }

        return query
            .OrderByDescending(a => a.CreatedAt)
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

