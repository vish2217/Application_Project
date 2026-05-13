using System.Collections.Generic;
using MediatR;

namespace Crm.Application.Accounts.Queries.GetAccounts;

public record GetAccountsQuery : IRequest<IEnumerable<AccountDto>>;
