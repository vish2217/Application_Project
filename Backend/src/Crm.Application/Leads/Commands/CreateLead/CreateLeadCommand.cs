using System;
using MediatR;

namespace Crm.Application.Leads.Commands.CreateLead;

public record CreateLeadCommand(
    string FirstName,
    string LastName,
    string Company,
    string Email,
    string? PhoneNumber,
    Guid? AssignedToId
) : IRequest<Guid>;
