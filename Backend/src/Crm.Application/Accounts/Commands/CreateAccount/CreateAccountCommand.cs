using System;
using MediatR;

namespace Crm.Application.Accounts.Commands.CreateAccount;

public record CreateAccountCommand(
    string Name,
    string? Industry,
    string? Website,
    Guid? OwnerId
) : IRequest<Guid>;
