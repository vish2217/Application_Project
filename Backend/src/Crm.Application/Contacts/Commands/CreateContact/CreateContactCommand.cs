using System;
using MediatR;

namespace Crm.Application.Contacts.Commands.CreateContact;

public record CreateContactCommand(
    string FirstName,
    string LastName,
    string Email,
    string? PhoneNumber,
    Guid? AccountId,
    Guid? OwnerId
) : IRequest<Guid>;
