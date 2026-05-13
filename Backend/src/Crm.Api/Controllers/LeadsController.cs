using System;
using System.Threading.Tasks;
using Crm.Application.Leads.Commands.CreateLead;
using Crm.Application.Leads.Commands.UpdateLead;
using Crm.Application.Leads.Queries.GetLeads;
using Crm.Application.Leads.Queries;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;

namespace Crm.Api.Controllers;

public class LeadsController : ApiControllerBase
{
    [HttpPost]
    [ProducesResponseType(StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<Guid>> Create(CreateLeadCommand command)
    {
        var result = await Mediator.Send(command);
        return CreatedAtAction(nameof(Get), new { id = result }, result);
    }

    [HttpPut("{id}")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult> Update(Guid id, UpdateLeadCommand command)
    {
        if (id != command.Id)
            return BadRequest("ID mismatch");

        var result = await Mediator.Send(command);
        if (!result)
            return NotFound();

        return Ok();
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<LeadDto>>> Get()
    {
        return Ok(await Mediator.Send(new GetLeadsQuery()));
    }

    [HttpGet("{id}")]
    public async Task<ActionResult> Get(Guid id)
    {
        // Placeholder for GetLeadByIdQuery
        await Task.CompletedTask;
        return Ok(new { Id = id, Status = "Pending Implementation of Queries" });
    }
}
