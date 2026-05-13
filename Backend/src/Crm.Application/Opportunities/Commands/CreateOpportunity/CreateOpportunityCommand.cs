using System;
using MediatR;

namespace Crm.Application.Opportunities.Commands.CreateOpportunity;

public record CreateOpportunityCommand(
    string Name,
    decimal Amount,
    double Probability,
    Guid? AccountId,
    Guid? OwnerId,
    DateTime? CloseDate
) : IRequest<Guid>;
