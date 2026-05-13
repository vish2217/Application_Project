using System;
using System.Threading;
using System.Threading.Tasks;
using Crm.Application.Common.Interfaces;
using Crm.Domain.Entities;
using MediatR;

namespace Crm.Application.Opportunities.Commands.CreateOpportunity;

public class CreateOpportunityCommandHandler : IRequestHandler<CreateOpportunityCommand, Guid>
{
    private readonly IOpportunityRepository _opportunityRepository;
    private readonly IAccountRepository _accountRepository;
    private readonly IUnitOfWork _unitOfWork;

    public CreateOpportunityCommandHandler(
        IOpportunityRepository opportunityRepository, 
        IAccountRepository accountRepository,
        IUnitOfWork unitOfWork)
    {
        _opportunityRepository = opportunityRepository;
        _accountRepository = accountRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<Guid> Handle(CreateOpportunityCommand request, CancellationToken cancellationToken)
    {
        // Simple validation: Account must exist if provided
        if (request.AccountId.HasValue && request.AccountId.Value != Guid.Empty)
        {
            var account = await _accountRepository.GetByIdAsync(request.AccountId.Value);
            if (account == null)
            {
                throw new Exception($"Account {request.AccountId} not found.");
            }
        }

        var opportunity = Opportunity.Create(
            request.Name,
            request.Amount,
            request.Probability,
            request.AccountId,
            request.OwnerId,
            request.CloseDate
        );

        _opportunityRepository.Add(opportunity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return opportunity.Id;
    }
}
