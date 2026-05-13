using System.Collections.Generic;
using MediatR;

namespace Crm.Application.Contacts.Queries.GetContacts;

public record GetContactsQuery : IRequest<IEnumerable<ContactDto>>;
