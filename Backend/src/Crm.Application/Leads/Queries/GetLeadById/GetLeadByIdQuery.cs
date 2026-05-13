using System;
using MediatR;

namespace Crm.Application.Leads.Queries.GetLeadById;

public record GetLeadByIdQuery(Guid Id) : IRequest<LeadDto?>;
