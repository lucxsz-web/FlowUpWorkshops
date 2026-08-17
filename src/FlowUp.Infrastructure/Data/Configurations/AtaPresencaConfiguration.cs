using FlowUp.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace FlowUp.Infrastructure.Data.Configurations;

public class AtaPresencaConfiguration : IEntityTypeConfiguration<AtaPresenca>
{
    public void Configure(EntityTypeBuilder<AtaPresenca> builder)
    {
        builder.ToTable("atas_presenca");

        builder.HasKey(a => new { a.ColaboradorId, a.WorkshopId });

        builder.HasOne(a => a.Colaborador)
            .WithMany(c => c.AtasPresenca)
            .HasForeignKey(a => a.ColaboradorId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasOne(a => a.Workshop)
            .WithMany(w => w.AtasPresenca)
            .HasForeignKey(a => a.WorkshopId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.Property(a => a.DataRegistro)
            .HasDefaultValueSql("CURRENT_TIMESTAMP");
    }
}
