using Crm.Application.Common.Interfaces;
using Crm.Domain.Entities;

namespace Crm.Infrastructure.Persistence.Repositories;

public class AccountRepository : Repository<Account>, IAccountRepository
{
    public AccountRepository(ApplicationDbContext dbContext) : base(dbContext)
    {
    }
}
