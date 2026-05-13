using Crm.Application.Common.Interfaces;
using Crm.Domain.Entities;

namespace Crm.Infrastructure.Persistence.Repositories;

public class ContactRepository : Repository<Contact>, IContactRepository
{
    public ContactRepository(ApplicationDbContext dbContext) : base(dbContext)
    {
    }
}
