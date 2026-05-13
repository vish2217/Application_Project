using System;
using MediatR;

namespace Crm.Application.Contacts.Commands.UpdateContact;

public record UpdateContactCommand(
    Guid Id,
    string FirstName,
    string LastName,
    string Email,
    string? PhoneNumber,
    Guid AccountId,
    Guid? OwnerId
) : IRequest<bool>;
