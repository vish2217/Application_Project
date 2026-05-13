using System.Threading;
using System.Threading.Tasks;
using Crm.Application.Common.Interfaces;
using MediatR;

namespace Crm.Application.Accounts.Queries.GetAccountById;

public class GetAccountByIdQueryHandler : IRequestHandler<GetAccountByIdQuery, AccountDto?>
{
    private readonly IAccountRepository _accountRepository;

    public GetAccountByIdQueryHandler(IAccountRepository accountRepository)
    {
        _accountRepository = accountRepository;
    }

    public async Task<AccountDto?> Handle(GetAccountByIdQuery request, CancellationToken cancellationToken)
    {
        var account = await _accountRepository.GetByIdAsync(request.Id);

        if (account == null) return null;

        return new AccountDto(
            account.Id,
            account.Name,
            account.Industry,
            account.Website,
            account.OwnerId
        );
    }
}
