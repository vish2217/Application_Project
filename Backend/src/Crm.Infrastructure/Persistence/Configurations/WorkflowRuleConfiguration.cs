using Crm.Domain.Entities.Workflows;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Crm.Infrastructure.Persistence.Configurations;

public class WorkflowRuleConfiguration : IEntityTypeConfiguration<WorkflowRule>
{
    public void Configure(EntityTypeBuilder<WorkflowRule> builder)
    {
        builder.HasKey(w => w.Id);
        
        builder.Property(w => w.Name).IsRequired().HasMaxLength(255);
        builder.Property(w => w.Description).HasMaxLength(1000);
        
        // Enum mappings natively mapped to integer by EF Core unless specified otherwise
        builder.Property(w => w.TargetEntity).IsRequired();
        builder.Property(w => w.TriggerOn).IsRequired();
        
        // JSON storage for dynamic evaluate conditions
        // In PostgreSQL this maps natively well to 'jsonb', but 'varchar/longtext' in SQL Server
        builder.Property(w => w.ConditionsJson).HasColumnType("jsonb");

        builder.HasMany(w => w.Actions)
            .WithOne(a => a.Rule)
            .HasForeignKey(a => a.WorkflowRuleId)
            .OnDelete(DeleteBehavior.Cascade); // Rules deleted = actions deleted
    }
}
