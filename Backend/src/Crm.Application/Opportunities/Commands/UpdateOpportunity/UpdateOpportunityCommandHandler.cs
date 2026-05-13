using System.Threading;
using System.Threading.Tasks;
using Crm.Application.Common.Interfaces;
using MediatR;

namespace Crm.Application.Opportunities.Commands.UpdateOpportunity;

public class UpdateOpportunityCommandHandler : IRequestHandler<UpdateOpportunityCommand, bool>
{
    private readonly IOpportunityRepository _opportunityRepository;
    private readonly IUnitOfWork _unitOfWork;

    public UpdateOpportunityCommandHandler(IOpportunityRepository opportunityRepository, IUnitOfWork unitOfWork)
    {
        _opportunityRepository = opportunityRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<bool> Handle(UpdateOpportunityCommand request, CancellationToken cancellationToken)
    {
        var opportunity = await _opportunityRepository.GetByIdAsync(request.Id);
        
        if (opportunity == null) return false;

        opportunity.UpdateStage(request.Stage);
        opportunity.UpdateAmount(request.Amount);
        opportunity.UpdateProbability(request.Probability);
        opportunity.UpdateDetails(request.Name, request.CloseDate, request.AccountId);

        _opportunityRepository.Update(opportunity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return true;
    }
}
