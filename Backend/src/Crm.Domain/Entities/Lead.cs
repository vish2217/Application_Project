using System;
using Crm.Domain.Common;

namespace Crm.Domain.Entities;

public class Lead : Entity
{
    public string FirstName { get; private set; }
    public string LastName { get; private set; }
    public string Company { get; private set; }
    public string Email { get; private set; }
    public string? PhoneNumber { get; private set; }
    public string Status { get; private set; } // e.g. New, Contacted, Qualified, Lost
    public Guid? AssignedToId { get; private set; }

    private Lead() { } // EF Core

    public static Lead Create(string firstName, string lastName, string company, string email, string? phoneNumber, Guid? assignedToId)
    {
        return new Lead
        {
            Id = Guid.NewGuid(),
            FirstName = firstName,
            LastName = lastName,
            Company = company,
            Email = email,
            PhoneNumber = phoneNumber,
            Status = "New",
            AssignedToId = assignedToId
        };
    }

    public void UpdateStatus(string newStatus)
    {
        Status = newStatus;
    }

    public void AssignTo(Guid userId)
    {
        AssignedToId = userId;
    }

    public void UpdateDetails(string firstName, string lastName, string company, string email, string? phoneNumber)
    {
        FirstName = firstName;
        LastName = lastName;
        Company = company;
        Email = email;
        PhoneNumber = phoneNumber;
    }
}
