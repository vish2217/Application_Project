using System;
using System.Threading;
using System.Threading.Tasks;
using Crm.Application.Common.Interfaces;
using Crm.Domain.Entities;
using MediatR;

namespace Crm.Application.Leads.Commands.CreateLead;

public class CreateLeadCommandHandler : IRequestHandler<CreateLeadCommand, Guid>
{
    private readonly ILeadRepository _leadRepository;
    private readonly IUnitOfWork _unitOfWork;

    public CreateLeadCommandHandler(ILeadRepository leadRepository, IUnitOfWork unitOfWork)
    {
        _leadRepository = leadRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<Guid> Handle(CreateLeadCommand request, CancellationToken cancellationToken)
    {
        var lead = Lead.Create(
            request.FirstName,
            request.LastName,
            request.Company,
            request.Email,
            request.PhoneNumber,
            request.AssignedToId
        );

        _leadRepository.Add(lead);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return lead.Id;
    }
}
