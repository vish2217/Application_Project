using System;
using Crm.Domain.Common;

namespace Crm.Domain.Entities;

public class Opportunity : Entity
{
    public string Name { get; private set; }
    public decimal Amount { get; private set; }
    public string Stage { get; private set; } // e.g. Prospecting, Qualification, Proposal, Won, Lost
    public double Probability { get; private set; }
    public DateTime? CloseDate { get; private set; }
    public Guid? AccountId { get; private set; }
    public Guid? OwnerId { get; private set; }

    public Account? Account { get; private set; } // Navigation property

    private Opportunity() { } // EF Core

    public static Opportunity Create(string name, decimal amount, double probability, Guid? accountId, Guid? ownerId, DateTime? closeDate = null)
    {
        return new Opportunity
        {
            Id = Guid.NewGuid(),
            Name = name,
            Amount = amount,
            Probability = probability,
            Stage = "Prospecting",
            AccountId = accountId,
            OwnerId = ownerId,
            CloseDate = closeDate
        };
    }

    public void UpdateStage(string newStage)
    {
        Stage = newStage;
    }

    public void UpdateAmount(decimal newAmount)
    {
        Amount = newAmount;
    }

    public void UpdateProbability(double newProbability)
    {
        Probability = newProbability;
    }

    public void UpdateDetails(string name, DateTime? closeDate, Guid? accountId)
    {
        Name = name;
        CloseDate = closeDate;
        AccountId = accountId;
    }
}
