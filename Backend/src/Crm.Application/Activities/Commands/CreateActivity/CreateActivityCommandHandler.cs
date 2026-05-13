using System;
using System.Threading;
using System.Threading.Tasks;
using Crm.Application.Common.Interfaces;
using Crm.Domain.Entities;
using MediatR;

namespace Crm.Application.Activities.Commands.CreateActivity;

public class CreateActivityCommandHandler : IRequestHandler<CreateActivityCommand, Guid>
{
    private readonly IActivityRepository _activityRepository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly IEmailService _emailService;
    private readonly ILeadRepository _leadRepository;
    private readonly IContactRepository _contactRepository;

    public CreateActivityCommandHandler(
        IActivityRepository activityRepository, 
        IUnitOfWork unitOfWork,
        IEmailService emailService,
        ILeadRepository leadRepository,
        IContactRepository contactRepository)
    {
        _activityRepository = activityRepository;
        _unitOfWork = unitOfWork;
        _emailService = emailService;
        _leadRepository = leadRepository;
        _contactRepository = contactRepository;
    }

    public async Task<Guid> Handle(CreateActivityCommand request, CancellationToken cancellationToken)
    {
        var activity = new Activity
        {
            Subject = request.Subject,
            Description = request.Description,
            Type = request.Type,
            DueDate = request.DueDate,
            LeadId = request.LeadId,
            ContactId = request.ContactId,
            AccountId = request.AccountId,
            OpportunityId = request.OpportunityId,
            IsCompleted = false
        };

        _activityRepository.Add(activity);
        
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        // Send email notification based on assignment
        string? targetEmail = null;
        string assigneeName = string.Empty;

        if (request.ContactId.HasValue)
        {
            var contact = await _contactRepository.GetByIdAsync(request.ContactId.Value);
            if (contact != null)
            {
                targetEmail = contact.Email;
                assigneeName = $"{contact.FirstName} {contact.LastName}";
            }
        }
        else if (request.LeadId.HasValue)
        {
            var lead = await _leadRepository.GetByIdAsync(request.LeadId.Value);
            if (lead != null)
            {
                targetEmail = lead.Email;
                assigneeName = $"{lead.FirstName} {lead.LastName}";
            }
        }

        if (!string.IsNullOrEmpty(targetEmail))
        {
            var formattedDate = activity.DueDate?.ToString("f") ?? "No due date";
            var emailSubject = $"New Task/Meeting Assigned: {activity.Subject}";
            var emailBody = $@"
                <h3>Hello {assigneeName},</h3>
                <p>A new {activity.Type} has been assigned to you.</p>
                <ul>
                    <li><strong>Subject:</strong> {activity.Subject}</li>
                    <li><strong>Due Date:</strong> {formattedDate}</li>
                    <li><strong>Description:</strong> {activity.Description ?? "N/A"}</li>
                </ul>
                <p>Thank you,</p>
                <p>CRM System</p>";

            await _emailService.SendEmailAsync(targetEmail, emailSubject, emailBody, cancellationToken);
        }

        return activity.Id;
    }
}
