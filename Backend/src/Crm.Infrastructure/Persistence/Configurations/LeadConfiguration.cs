using Crm.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Crm.Infrastructure.Persistence.Configurations;

public class LeadConfiguration : IEntityTypeConfiguration<Lead>
{
    public void Configure(EntityTypeBuilder<Lead> builder)
    {
        builder.HasKey(l => l.Id);
        
        builder.Property(l => l.FirstName).IsRequired().HasMaxLength(100);
        builder.Property(l => l.LastName).IsRequired().HasMaxLength(100);
        builder.Property(l => l.Company).IsRequired().HasMaxLength(200);
        builder.Property(l => l.Email).IsRequired().HasMaxLength(255);
        builder.Property(l => l.PhoneNumber).HasMaxLength(50);
        builder.Property(l => l.Status).IsRequired().HasMaxLength(50);
        
        // Base Entity Properties
        builder.Property(l => l.CreatedBy).HasMaxLength(100);
        builder.Property(l => l.LastModifiedBy).HasMaxLength(100);
    }
}
