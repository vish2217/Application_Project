using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Crm.Application.Common.Interfaces;
using MediatR;

namespace Crm.Application.Contacts.Queries.GetContacts;

public class GetContactsQueryHandler : IRequestHandler<GetContactsQuery, IEnumerable<ContactDto>>
{
    private readonly IContactRepository _contactRepository;
    private readonly ICurrentUserService _currentUser;

    public GetContactsQueryHandler(IContactRepository contactRepository, ICurrentUserService currentUser)
    {
        _contactRepository = contactRepository;
        _currentUser = currentUser;
    }

    public async Task<IEnumerable<ContactDto>> Handle(GetContactsQuery request, CancellationToken cancellationToken)
    {
        var contacts = await _contactRepository.GetAllAsync();

        // Filter contacts by the currently logged-in user
        var filtered = contacts.Where(c => c.OwnerId == null || c.OwnerId.ToString() == _currentUser.UserId);

        return filtered.Select(c => new ContactDto(
            c.Id,
            c.FirstName,
            c.LastName,
            c.Email,
            c.PhoneNumber,
            c.AccountId,
            c.Account?.Name,
            c.OwnerId
        ));
    }
}
