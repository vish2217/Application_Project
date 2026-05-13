using System;
using System.Collections.Generic;
using Crm.Domain.Common;

namespace Crm.Domain.Entities;

public class Account : Entity
{
    public string Name { get; private set; }
    public string? Industry { get; private set; }
    public string? Website { get; private set; }
    public Guid? OwnerId { get; private set; }

    private readonly List<Contact> _contacts = new();
    public IReadOnlyCollection<Contact> Contacts => _contacts.AsReadOnly();

    private readonly List<Opportunity> _opportunities = new();
    public IReadOnlyCollection<Opportunity> Opportunities => _opportunities.AsReadOnly();

    private Account() { } // EF Core

    public static Account Create(string name, string? industry, string? website, Guid? ownerId)
    {
        return new Account
        {
            Id = Guid.NewGuid(),
            Name = name,
            Industry = industry,
            Website = website,
            OwnerId = ownerId
        };
    }

    public void UpdateDetails(string name, string? industry, string? website)
    {
        Name = name;
        Industry = industry;
        Website = website;
    }
}
