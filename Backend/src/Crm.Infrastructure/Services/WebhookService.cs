using System.Net.Http;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using Crm.Application.Common.Interfaces;
using Microsoft.Extensions.Logging;

namespace Crm.Infrastructure.Services;

public class WebhookService : IWebhookService
{
    private readonly IHttpClientFactory _httpClientFactory;
    private readonly ILogger<WebhookService> _logger;

    public WebhookService(IHttpClientFactory httpClientFactory, ILogger<WebhookService> logger)
    {
        _httpClientFactory = httpClientFactory;
        _logger = logger;
    }

    public async Task CallWebhookAsync(string url, string payloadJson, CancellationToken ct = default)
    {
        try
        {
            using var client = _httpClientFactory.CreateClient();
            var content = new StringContent(payloadJson, Encoding.UTF8, "application/json");
            
            _logger.LogInformation("Calling Webhook at {Url}...", url);
            var response = await client.PostAsync(url, content, ct);
            
            if (response.IsSuccessStatusCode)
            {
                _logger.LogInformation("Successfully called webhook at {Url}", url);
            }
            else
            {
                _logger.LogWarning("Failed to call webhook at {Url}. Status: {Status}", url, response.StatusCode);
            }
        }
        catch (System.Exception ex)
        {
            _logger.LogError(ex, "Error occurred while calling webhook at {Url}", url);
        }
    }
}
