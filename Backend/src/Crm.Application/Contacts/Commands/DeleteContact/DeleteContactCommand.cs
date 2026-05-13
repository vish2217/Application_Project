using System;
using MediatR;

namespace Crm.Application.Contacts.Commands.DeleteContact;

public record DeleteContactCommand(Guid Id) : IRequest<bool>;
