using System;
using MediatR;

namespace Crm.Application.Opportunities.Queries.GetOpportunityById;

public record GetOpportunityByIdQuery(Guid Id) : IRequest<OpportunityDto?>;
