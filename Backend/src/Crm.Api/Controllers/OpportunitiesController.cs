using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Crm.Application.Opportunities.Commands.CreateOpportunity;
using Crm.Application.Opportunities.Commands.UpdateOpportunityStage;
using Crm.Application.Opportunities.Commands.UpdateOpportunity;
using Crm.Application.Opportunities.Commands.DeleteOpportunity;
using Crm.Application.Opportunities.Queries;
using Crm.Application.Opportunities.Queries.GetOpportunities;
using Crm.Application.Opportunities.Queries.GetOpportunityById;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Crm.Api.Controllers;

public class OpportunitiesController : ApiControllerBase
{
    [HttpPost]
    [ProducesResponseType(StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<Guid>> Create(CreateOpportunityCommand command)
    {
        var result = await Mediator.Send(command);
        return CreatedAtAction(nameof(Get), new { id = result }, result);
    }

    [HttpGet]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<ActionResult<IEnumerable<OpportunityDto>>> GetAll()
    {
        var result = await Mediator.Send(new GetOpportunitiesQuery());
        return Ok(result);
    }

    [HttpGet("{id}")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<OpportunityDto>> Get(Guid id)
    {
        var result = await Mediator.Send(new GetOpportunityByIdQuery(id));
        if (result == null) return NotFound();
        return Ok(result);
    }

    [HttpPut("{id}/stage")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult> UpdateStage(Guid id, [FromBody] UpdateOpportunityStageRequest request)
    {
        var result = await Mediator.Send(new UpdateOpportunityStageCommand(id, request.Stage));
        
        if (!result)
            return NotFound();
            
        return NoContent();
    }

    public record UpdateOpportunityStageRequest(string Stage);

    [HttpPut("{id}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult> Update(Guid id, UpdateOpportunityCommand command)
    {
        if (id != command.Id) return BadRequest();

        var result = await Mediator.Send(command);
        if (!result) return NotFound();

        return NoContent();
    }

    [HttpDelete("{id}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult> Delete(Guid id)
    {
        var result = await Mediator.Send(new DeleteOpportunityCommand(id));
        if (!result) return NotFound();

        return NoContent();
    }
}
