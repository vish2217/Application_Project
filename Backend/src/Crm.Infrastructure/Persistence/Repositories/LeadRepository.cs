using Crm.Application.Common.Interfaces;
using Crm.Domain.Entities;

namespace Crm.Infrastructure.Persistence.Repositories;

public class LeadRepository : Repository<Lead>, ILeadRepository
{
    public LeadRepository(ApplicationDbContext dbContext) : base(dbContext)
    {
    }
}
