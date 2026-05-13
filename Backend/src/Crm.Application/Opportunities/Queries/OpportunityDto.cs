using System;

namespace Crm.Application.Opportunities.Queries;

public record OpportunityDto(
    Guid Id,
    string Name,
    decimal Amount,
    string Stage,
    double Probability,
    DateTime? CloseDate,
    Guid? AccountId,
    string? AccountName,
    Guid? OwnerId,
    DateTime CreatedAt
);
