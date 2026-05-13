using System;
using System.Text.Json;
using System.Reflection;
using System.Threading;
using System.Threading.Tasks;
using Crm.Application.Common.Interfaces;
using Crm.Application.Common.Interfaces.Workflows;
using Crm.Domain.Entities.Workflows;
using Crm.Domain.Enums;
using Microsoft.Extensions.Logging;

namespace Crm.Infrastructure.Workflows;

public class WorkflowActionDispatcher : IWorkflowActionDispatcher
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IEmailService _emailService;
    private readonly IWebhookService _webhookService;
    private readonly ILogger<WorkflowActionDispatcher> _logger;

    public WorkflowActionDispatcher(
        IUnitOfWork unitOfWork, 
        IEmailService emailService, 
        IWebhookService webhookService,
        ILogger<WorkflowActionDispatcher> logger)
    {
        _unitOfWork = unitOfWork;
        _emailService = emailService;
        _webhookService = webhookService;
        _logger = logger;
    }

    public async Task DispatchAsync(WorkflowAction action, object targetEntity, CancellationToken cancellationToken)
    {
        switch (action.Type)
        {
            case ActionType.UpdateField:
                await HandleUpdateField(action, targetEntity, cancellationToken);
                break;
                
            case ActionType.SendEmail:
                await HandleSendEmail(action, targetEntity, cancellationToken);
                break;
                
            case ActionType.WebhookCall:
                await HandleWebhookCall(action, targetEntity, cancellationToken);
                break;
                
            case ActionType.CreateTask:
                _logger.LogInformation("Workflow: Creating Task logic to be implemented {Config}", action.ConfigurationJson);
                break;
                
            default:
                _logger.LogWarning("Workflow: Action type {Type} handled as log-only for now.", action.Type);
                break;
        }
    }

    private async Task HandleSendEmail(WorkflowAction action, object targetEntity, CancellationToken cancellationToken)
    {
        try
        {
            using var doc = JsonDocument.Parse(action.ConfigurationJson);
            var to = doc.RootElement.GetProperty("to").GetString();
            var subject = doc.RootElement.GetProperty("subject").GetString();
            var body = doc.RootElement.GetProperty("body").GetString();

            if (string.IsNullOrEmpty(to) || string.IsNullOrEmpty(subject) || string.IsNullOrEmpty(body))
                return;

            await _emailService.SendEmailAsync(to, subject, body, cancellationToken);
        }
        catch (System.Exception ex)
        {
            _logger.LogError(ex, "Error executing SendEmail workflow action");
        }
    }

    private async Task HandleWebhookCall(WorkflowAction action, object targetEntity, CancellationToken cancellationToken)
    {
        try
        {
            using var doc = JsonDocument.Parse(action.ConfigurationJson);
            var url = doc.RootElement.GetProperty("url").GetString();
            var payload = doc.RootElement.GetProperty("payload").GetRawText();

            if (string.IsNullOrEmpty(url)) return;

            await _webhookService.CallWebhookAsync(url, payload, cancellationToken);
        }
        catch (System.Exception ex)
        {
            _logger.LogError(ex, "Error executing WebhookCall workflow action");
        }
    }

    private async Task HandleUpdateField(WorkflowAction action, object targetEntity, CancellationToken cancellationToken)
    {
        try
        {
            using var doc = JsonDocument.Parse(action.ConfigurationJson);
            var field = doc.RootElement.GetProperty("field").GetString();
            var valueJson = doc.RootElement.GetProperty("value");

            if (string.IsNullOrEmpty(field)) return;

            var property = targetEntity.GetType().GetProperty(field, BindingFlags.Public | BindingFlags.Instance | BindingFlags.IgnoreCase);
            if (property == null || !property.CanWrite) return;

            object? valueToSet = null;
            
            // Handle basic types
            if (property.PropertyType == typeof(string))
                valueToSet = valueJson.GetString();
            else if (property.PropertyType == typeof(int))
                valueToSet = valueJson.GetInt32();
            else if (property.PropertyType == typeof(decimal))
                valueToSet = valueJson.GetDecimal();
            else if (property.PropertyType == typeof(bool))
                valueToSet = valueJson.GetBoolean();
            else if (property.PropertyType.IsEnum)
                valueToSet = Enum.Parse(property.PropertyType, valueJson.GetString() ?? string.Empty, true);

            property.SetValue(targetEntity, valueToSet);
            
            _logger.LogInformation("Workflow updated field {Field} on {Entity} to {Value}", field, targetEntity.GetType().Name, valueToSet);
            
            // Since this is called AFTER the initial SaveChanges, we need to save the automatic update
            await _unitOfWork.SaveChangesAsync(cancellationToken);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error executing UpdateField workflow action");
        }
    }
}
