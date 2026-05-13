using System;
using MediatR;

namespace Crm.Application.Accounts.Commands.DeleteAccount;

public record DeleteAccountCommand(Guid Id) : IRequest<bool>;
