using System;
using System.Threading;
using System.Threading.Tasks;
using Crm.Application.Common.Interfaces;
using MediatR;

namespace Crm.Application.Opportunities.Commands.UpdateOpportunityStage;

public class UpdateOpportunityStageCommandHandler : IRequestHandler<UpdateOpportunityStageCommand, bool>
{
    private readonly IOpportunityRepository _opportunityRepository;
    private readonly IUnitOfWork _unitOfWork;

    public UpdateOpportunityStageCommandHandler(IOpportunityRepository opportunityRepository, IUnitOfWork unitOfWork)
    {
        _opportunityRepository = opportunityRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<bool> Handle(UpdateOpportunityStageCommand request, CancellationToken cancellationToken)
    {
        var opportunity = await _opportunityRepository.GetByIdAsync(request.OpportunityId);
        
        if (opportunity == null)
            return false;

        opportunity.UpdateStage(request.NewStage);
        
        _opportunityRepository.Update(opportunity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return true;
    }
}
