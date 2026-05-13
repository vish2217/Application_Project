using Crm.Domain.Entities.Workflows;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Crm.Infrastructure.Persistence.Configurations;

public class WorkflowActionConfiguration : IEntityTypeConfiguration<WorkflowAction>
{
    public void Configure(EntityTypeBuilder<WorkflowAction> builder)
    {
        builder.HasKey(a => a.Id);
        
        builder.Property(a => a.Type).IsRequired();
        builder.Property(a => a.ExecutionOrder).IsRequired();
        builder.Property(a => a.ConfigurationJson).IsRequired().HasColumnType("jsonb");
    }
}
