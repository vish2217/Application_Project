using System.Collections.Generic;
using MediatR;

namespace Crm.Application.Opportunities.Queries.GetOpportunities;

public record GetOpportunitiesQuery : IRequest<IEnumerable<OpportunityDto>>;
