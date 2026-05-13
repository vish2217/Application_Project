using System;
using MediatR;

namespace Crm.Application.Opportunities.Commands.UpdateOpportunityStage;

public record UpdateOpportunityStageCommand(
    Guid OpportunityId,
    string NewStage
) : IRequest<bool>;
