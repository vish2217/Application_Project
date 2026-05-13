using Crm.Application.Common.Interfaces;
using Crm.Domain.Entities;

namespace Crm.Infrastructure.Persistence.Repositories;

public class OpportunityRepository : Repository<Opportunity>, IOpportunityRepository
{
    public OpportunityRepository(ApplicationDbContext dbContext) : base(dbContext)
    {
    }
}
