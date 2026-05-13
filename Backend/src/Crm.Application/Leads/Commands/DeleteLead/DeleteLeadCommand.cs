using System;
using MediatR;

namespace Crm.Application.Leads.Commands.DeleteLead;

public record DeleteLeadCommand(Guid Id) : IRequest<bool>;
