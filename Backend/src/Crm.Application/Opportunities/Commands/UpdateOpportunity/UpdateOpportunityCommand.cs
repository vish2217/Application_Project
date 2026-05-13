using System;
using MediatR;

namespace Crm.Application.Opportunities.Commands.UpdateOpportunity;

public record UpdateOpportunityCommand(
    Guid Id,
    string Name,
    string Stage,
    decimal Amount,
    double Probability,
    DateTime? CloseDate,
    Guid? AccountId
) : IRequest<bool>;
