using System.Threading.Tasks;
using Crm.Application.Chatbot.Commands;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Crm.Api.Controllers;

[Authorize]
public class ChatbotController : ApiControllerBase
{
    [HttpPost("ask")]
    public async Task<ActionResult<string>> Ask([FromBody] AskChatbotRequest request)
    {
        var response = await Mediator.Send(new AskChatbotCommand(request.Message));
        return Ok(new { text = response });
    }
}

public class AskChatbotRequest
{
    public string Message { get; set; } = string.Empty;
}
