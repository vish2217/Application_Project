using System;

namespace Crm.Application.Accounts.Queries;

public record AccountDto(
    Guid Id,
    string Name,
    string? Industry,
    string? Website,
    Guid? OwnerId
);
