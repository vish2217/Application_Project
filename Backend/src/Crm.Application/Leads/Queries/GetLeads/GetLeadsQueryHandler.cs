using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Crm.Application.Common.Interfaces;
using MediatR;

namespace Crm.Application.Leads.Queries.GetLeads;

public class GetLeadsQueryHandler : IRequestHandler<GetLeadsQuery, IEnumerable<LeadDto>>
{
    private readonly ILeadRepository _leadRepository;
    private readonly ICurrentUserService _currentUser;

    public GetLeadsQueryHandler(ILeadRepository leadRepository, ICurrentUserService currentUser)
    {
        _leadRepository = leadRepository;
        _currentUser = currentUser;
    }

    public async Task<IEnumerable<LeadDto>> Handle(GetLeadsQuery request, CancellationToken cancellationToken)
    {
        var leads = await _leadRepository.GetAllAsync();

        // Filter leads by the currently logged-in user
        var filtered = leads.Where(l => l.AssignedToId == null || l.AssignedToId.ToString() == _currentUser.UserId);

        return filtered.Select(l => new LeadDto(
            l.Id,
            l.FirstName,
            l.LastName,
            l.Company,
            l.Email,
            l.PhoneNumber,
            l.Status,
            l.AssignedToId
        ));
    }
}
