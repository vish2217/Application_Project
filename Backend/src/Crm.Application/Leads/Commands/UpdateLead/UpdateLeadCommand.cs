using System;
using MediatR;

namespace Crm.Application.Leads.Commands.UpdateLead;

public record UpdateLeadCommand(
    Guid Id,
    string FirstName,
    string LastName,
    string Company,
    string Email,
    string? PhoneNumber,
    string Status,
    Guid? AssignedToId
) : IRequest<bool>;
