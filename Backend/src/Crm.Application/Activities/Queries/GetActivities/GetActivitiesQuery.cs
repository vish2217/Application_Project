using System;
using System.Collections.Generic;
using MediatR;

namespace Crm.Application.Activities.Queries.GetActivities;

public record GetActivitiesQuery : IRequest<List<ActivityDto>>
{
    public Guid? LeadId { get; init; }
    public Guid? ContactId { get; init; }
    public Guid? AccountId { get; init; }
    public Guid? OpportunityId { get; init; }
}
