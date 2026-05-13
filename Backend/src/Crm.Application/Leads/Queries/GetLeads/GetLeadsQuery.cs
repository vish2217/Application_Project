using System.Collections.Generic;
using MediatR;

namespace Crm.Application.Leads.Queries.GetLeads;

public record GetLeadsQuery : IRequest<IEnumerable<LeadDto>>;
