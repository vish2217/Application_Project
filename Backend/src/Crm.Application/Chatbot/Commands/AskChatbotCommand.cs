using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
using MediatR;

namespace Crm.Application.Chatbot.Commands;

public record AskChatbotCommand(string Message) : IRequest<string>;

public class AskChatbotCommandHandler : IRequestHandler<AskChatbotCommand, string>
{
    private readonly HttpClient _httpClient;
    private readonly string _model;

    public AskChatbotCommandHandler(IHttpClientFactory httpClientFactory, Microsoft.Extensions.Configuration.IConfiguration configuration)
    {
        _httpClient = httpClientFactory.CreateClient("Grok");
        var baseUrl = configuration["Grok:BaseUrl"] ?? "https://api.x.ai";
        _model = configuration["Grok:Model"] ?? "grok-beta";
        var apiKey = configuration["Grok:ApiKey"];
        
        _httpClient.BaseAddress = new System.Uri(baseUrl);
        if (!string.IsNullOrEmpty(apiKey))
        {
            _httpClient.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", apiKey);
        }
    }

    public async Task<string> Handle(AskChatbotCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var payload = new
            {
                model = _model,
                messages = new[]
                {
                    new { role = "system", content = "You are SalesNexus AI, a helpful CRM assistant. Keep your responses short and professional in a few sentences." },
                    new { role = "user", content = request.Message }
                },
                stream = false
            };

            var content = new StringContent(JsonSerializer.Serialize(payload), Encoding.UTF8, "application/json");
            var response = await _httpClient.PostAsync("/v1/chat/completions", content, cancellationToken);

            if (response.IsSuccessStatusCode)
            {
                var responseString = await response.Content.ReadAsStringAsync(cancellationToken);
                using var document = JsonDocument.Parse(responseString);
                var root = document.RootElement;
                
                if (root.TryGetProperty("choices", out var choices) && choices.GetArrayLength() > 0)
                {
                    var firstChoice = choices[0];
                    if (firstChoice.TryGetProperty("message", out var message) && message.TryGetProperty("content", out var contentElement))
                    {
                        return contentElement.GetString() ?? "I received an empty response.";
                    }
                }
                return "I received an unexpected response format.";
            }

            return $"Sorry, I could not reach my AI model. (Status: {response.StatusCode}). Please check your API key.";
        }
        catch (HttpRequestException)
        {
            return "Sorry, my AI engine is currently unreachable. Make sure you have internet access and the API is up.";
        }
    }
}
