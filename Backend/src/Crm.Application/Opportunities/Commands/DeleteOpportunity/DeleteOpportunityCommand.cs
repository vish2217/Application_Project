using System;
using MediatR;

namespace Crm.Application.Opportunities.Commands.DeleteOpportunity;

public record DeleteOpportunityCommand(Guid Id) : IRequest<bool>;
