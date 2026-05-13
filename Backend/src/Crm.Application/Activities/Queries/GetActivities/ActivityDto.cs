using System;
using Crm.Domain.Enums;

namespace Crm.Application.Activities.Queries.GetActivities;

public class ActivityDto
{
    public Guid Id { get; set; }
    public string Subject { get; set; } = string.Empty;
    public string? Description { get; set; }
    public ActivityType Type { get; set; }
    public DateTime? DueDate { get; set; }
    public bool IsCompleted { get; set; }
    
    public Guid? LeadId { get; set; }
    public Guid? ContactId { get; set; }
    public Guid? AccountId { get; set; }
    public Guid? OpportunityId { get; set; }
    
    public DateTime CreatedAt { get; set; }
    public string? CreatedBy { get; set; }
}
