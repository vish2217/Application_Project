using System;
using System.Threading;
using System.Threading.Tasks;

namespace Crm.Application.Common.Interfaces;

public interface IEmailService
{
    Task SendEmailAsync(string to, string subject, string body, CancellationToken ct = default);
}
