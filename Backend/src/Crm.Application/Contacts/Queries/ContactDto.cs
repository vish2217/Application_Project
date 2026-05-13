using System;

namespace Crm.Application.Contacts.Queries;

public record ContactDto(
    Guid Id,
    string FirstName,
    string LastName,
    string Email,
    string? PhoneNumber,
    Guid? AccountId,
    string? AccountName,
    Guid? OwnerId
);
