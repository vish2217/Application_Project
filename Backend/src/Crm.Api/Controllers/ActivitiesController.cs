using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Crm.Application.Activities.Commands.CompleteTask;
using Crm.Application.Activities.Commands.CreateActivity;
using Crm.Application.Activities.Queries.GetActivities;
using Crm.Application.Activities.Queries.GetMyTasks;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Crm.Api.Controllers;

public class ActivitiesController : ApiControllerBase
{
    [HttpPost]
    public async Task<ActionResult<Guid>> Create([FromBody] CreateActivityCommand command)
    {
        var id = await Mediator.Send(command);
        return Ok(id);
    }

    [HttpGet]
    public async Task<ActionResult<List<ActivityDto>>> GetActivities(
        [FromQuery] Guid? leadId,
        [FromQuery] Guid? contactId,
        [FromQuery] Guid? accountId,
        [FromQuery] Guid? opportunityId)
    {
        var query = new GetActivitiesQuery
        {
            LeadId = leadId,
            ContactId = contactId,
            AccountId = accountId,
            OpportunityId = opportunityId
        };

        var result = await Mediator.Send(query);
        return Ok(result);
    }

    [HttpGet("my-tasks")]
    public async Task<ActionResult<List<ActivityDto>>> GetMyTasks()
    {
        var result = await Mediator.Send(new GetMyTasksQuery());
        return Ok(result);
    }

    [HttpPut("{id}/complete")]
    public async Task<ActionResult> CompleteTask(Guid id)
    {
        await Mediator.Send(new CompleteTaskCommand { ActivityId = id });
        return NoContent();
    }
}
