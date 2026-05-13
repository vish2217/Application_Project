using System;
using Crm.Domain.Enums;
using MediatR;

namespace Crm.Application.Activities.Commands.CreateActivity;

public class CreateActivityCommand : IRequest<Guid>
{
    public string Subject { get; set; } = string.Empty;
    public string? Description { get; set; }
    public ActivityType Type { get; set; }
    public DateTime? DueDate { get; set; }
    public Guid? LeadId { get; set; }
    public Guid? ContactId { get; set; }
    public Guid? AccountId { get; set; }
    public Guid? OpportunityId { get; set; }
}
