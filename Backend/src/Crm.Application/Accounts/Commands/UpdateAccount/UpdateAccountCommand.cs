using System;
using MediatR;

namespace Crm.Application.Accounts.Commands.UpdateAccount;

public record UpdateAccountCommand(
    Guid Id,
    string Name,
    string? Industry,
    string? Website
) : IRequest<bool>;
