using System;
using Crm.Domain.Common;

namespace Crm.Domain.Entities;

public class Contact : Entity
{
    public string FirstName { get; private set; }
    public string LastName { get; private set; }
    public string Email { get; private set; }
    public string? PhoneNumber { get; private set; }
    public Guid? AccountId { get; private set; }
    public Guid? OwnerId { get; private set; }

    public Account? Account { get; private set; } // Navigation property

    private Contact() { } // EF Core

    public static Contact Create(string firstName, string lastName, string email, string? phoneNumber, Guid? accountId, Guid? ownerId)
    {
        return new Contact
        {
            Id = Guid.NewGuid(),
            FirstName = firstName,
            LastName = lastName,
            Email = email,
            PhoneNumber = phoneNumber,
            AccountId = accountId,
            OwnerId = ownerId
        };
    }

    public void UpdateDetails(string firstName, string lastName, string email, string? phoneNumber, Guid? accountId, Guid? ownerId)
    {
        FirstName = firstName;
        LastName = lastName;
        Email = email;
        PhoneNumber = phoneNumber;
        AccountId = accountId;
        OwnerId = ownerId;
    }
}
