using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Crm.Application.Common.Interfaces;
using MediatR;

namespace Crm.Application.Opportunities.Queries.GetOpportunities;

public class GetOpportunitiesQueryHandler : IRequestHandler<GetOpportunitiesQuery, IEnumerable<OpportunityDto>>
{
    private readonly IOpportunityRepository _opportunityRepository;
    private readonly ICurrentUserService _currentUser;

    public GetOpportunitiesQueryHandler(IOpportunityRepository opportunityRepository, ICurrentUserService currentUser)
    {
        _opportunityRepository = opportunityRepository;
        _currentUser = currentUser;
    }

    public async Task<IEnumerable<OpportunityDto>> Handle(GetOpportunitiesQuery request, CancellationToken cancellationToken)
    {
        var opportunities = await _opportunityRepository.GetAllAsync();

        // Filter opportunities by the currently logged-in user
        var filtered = opportunities.Where(o => o.OwnerId == null || o.OwnerId.ToString() == _currentUser.UserId);

        return filtered.Select(o => new OpportunityDto(
            o.Id,
            o.Name,
            o.Amount,
            o.Stage,
            o.Probability,
            o.CloseDate,
            o.AccountId,
            o.Account?.Name,
            o.OwnerId,
            o.CreatedAt
        ));
    }
}
