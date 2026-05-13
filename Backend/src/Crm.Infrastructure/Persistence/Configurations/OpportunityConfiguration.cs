using Crm.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Crm.Infrastructure.Persistence.Configurations;

public class OpportunityConfiguration : IEntityTypeConfiguration<Opportunity>
{
    public void Configure(EntityTypeBuilder<Opportunity> builder)
    {
        builder.HasKey(o => o.Id);
        
        builder.Property(o => o.Name).IsRequired().HasMaxLength(200);
        builder.Property(o => o.Amount).HasColumnType("decimal(18,2)");
        builder.Property(o => o.Stage).IsRequired().HasMaxLength(50);
        
        builder.HasOne(o => o.Account)
            .WithMany(a => a.Opportunities)
            .HasForeignKey(o => o.AccountId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
