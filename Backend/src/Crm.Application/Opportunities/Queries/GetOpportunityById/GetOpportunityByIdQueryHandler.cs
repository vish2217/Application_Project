using System.Threading;
using System.Threading.Tasks;
using Crm.Application.Common.Interfaces;
using MediatR;

namespace Crm.Application.Opportunities.Queries.GetOpportunityById;

public class GetOpportunityByIdQueryHandler : IRequestHandler<GetOpportunityByIdQuery, OpportunityDto?>
{
    private readonly IOpportunityRepository _opportunityRepository;

    public GetOpportunityByIdQueryHandler(IOpportunityRepository opportunityRepository)
    {
        _opportunityRepository = opportunityRepository;
    }

    public async Task<OpportunityDto?> Handle(GetOpportunityByIdQuery request, CancellationToken cancellationToken)
    {
        var o = await _opportunityRepository.GetByIdAsync(request.Id);

        if (o == null) return null;

        return new OpportunityDto(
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
        );
    }
}
