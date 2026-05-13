using System;
using MediatR;

namespace Crm.Application.Contacts.Queries.GetContactById;

public record GetContactByIdQuery(Guid Id) : IRequest<ContactDto?>;
