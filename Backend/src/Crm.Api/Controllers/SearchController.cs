using System.Collections.Generic;
using System.Threading.Tasks;
using Crm.Application.Search.Queries.GetGlobalSearch;
using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace Crm.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SearchController : ControllerBase
{
    private readonly IMediator _mediator;

    public SearchController(IMediator mediator)
    {
        _mediator = mediator;
    }

    [HttpGet]
    public async Task<ActionResult<List<SearchResultDto>>> Search([FromQuery] string term, [FromQuery] int limit = 20)
    {
        if (string.IsNullOrWhiteSpace(term))
        {
            return BadRequest("Search term cannot be empty.");
        }

        var results = await _mediator.Send(new GetGlobalSearchQuery(term, limit));
        return Ok(results);
    }
}
