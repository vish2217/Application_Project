using System;

namespace Crm.Application.Leads.Queries;

public record LeadDto(
    Guid Id,
    string FirstName,
    string LastName,
    string Company,
    string Email,
    string? PhoneNumber,
    string Status,
    Guid? AssignedToId
);
