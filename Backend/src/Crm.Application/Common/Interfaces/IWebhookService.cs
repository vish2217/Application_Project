using System;
using System.Threading;
using System.Threading.Tasks;

namespace Crm.Application.Common.Interfaces;

public interface IWebhookService
{
    Task CallWebhookAsync(string url, string payloadJson, CancellationToken ct = default);
}
