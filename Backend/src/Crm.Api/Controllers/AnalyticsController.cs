using System.Threading.Tasks;
using Crm.Application.Analytics.Dtos;
using Crm.Application.Analytics.Queries.GetAnalyticsDashboard;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Crm.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AnalyticsController : ControllerBase
{
    private readonly IMediator _mediator;

    public AnalyticsController(IMediator mediator)
    {
        _mediator = mediator;
    }

    [HttpGet("dashboard")]
    public async Task<ActionResult<AnalyticsDashboardDto>> GetDashboard()
    {
        var result = await _mediator.Send(new GetAnalyticsDashboardQuery());
        return Ok(result);
    }
}
