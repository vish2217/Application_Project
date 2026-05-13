using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;
using System.Threading;
using System.Threading.Tasks;
using Crm.Domain.Common;
using Crm.Domain.Entities;
using Crm.Domain.Entities.Workflows;
using Crm.Domain.Enums;
using Crm.Application.Workflows.Commands.EvaluateRules;
using MediatR;

namespace Crm.Infrastructure.Persistence;

public class ApplicationDbContext : DbContext
{
    private readonly IPublisher _publisher;

    public DbSet<Account> Accounts => Set<Account>();
    public DbSet<Contact> Contacts => Set<Contact>();
    public DbSet<Lead> Leads => Set<Lead>();
    public DbSet<Opportunity> Opportunities => Set<Opportunity>();
    public DbSet<Activity> Activities => Set<Activity>();
    public DbSet<User> Users => Set<User>();

    public DbSet<WorkflowRule> WorkflowRules => Set<WorkflowRule>();
    public DbSet<WorkflowAction> WorkflowActions => Set<WorkflowAction>();

    public ApplicationDbContext(
        DbContextOptions<ApplicationDbContext> options,
        IPublisher publisher)
        : base(options)
    {
        _publisher = publisher;
    }

    protected override void OnModelCreating(ModelBuilder builder)
    {
        builder.ApplyConfigurationsFromAssembly(Assembly.GetExecutingAssembly());
        base.OnModelCreating(builder);
    }

    public override async Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        var domainEvents = new List<INotification>();

        // 1. Capture specific EntityModifiedEvents based on ChangeTracker
        var entries = ChangeTracker.Entries<Entity>()
            .Where(e => e.State == EntityState.Added || e.State == EntityState.Modified || e.State == EntityState.Deleted)
            .ToList();

        foreach (var entry in entries)
        {
            var entityType = GetEntityType(entry.Entity);
            if (entityType.HasValue)
            {
                var triggerEvent = entry.State switch
                {
                    EntityState.Added => TriggerEvent.OnCreated,
                    EntityState.Modified => TriggerEvent.OnUpdated,
                    EntityState.Deleted => TriggerEvent.OnDeleted,
                    _ => throw new ArgumentOutOfRangeException()
                };

                domainEvents.Add(new EntityModifiedEvent(entityType.Value, triggerEvent, entry.Entity.Id));
            }

            // 2. Capture explicit domain events added to the entity
            domainEvents.AddRange(entry.Entity.DomainEvents);
            entry.Entity.ClearDomainEvents();
        }

        var result = await base.SaveChangesAsync(cancellationToken);

        // 3. Dispatch all captured events
        foreach (var domainEvent in domainEvents)
        {
            await _publisher.Publish(domainEvent, cancellationToken);
        }

        return result;
    }

    private static EntityType? GetEntityType(Entity entity)
    {
        return entity switch
        {
            Lead => EntityType.Lead,
            Account => EntityType.Account,
            Contact => EntityType.Contact,
            Opportunity => EntityType.Opportunity,
            Activity => EntityType.Activity,
            _ => null
        };
    }
}
