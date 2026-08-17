using FlowUp.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace FlowUp.Infrastructure.Data.Configurations;

public class WorkshopConfiguration : IEntityTypeConfiguration<Workshop>
{
    public void Configure(EntityTypeBuilder<Workshop> builder)
    {
        builder.ToTable("workshops");

        builder.HasKey(w => w.Id);

        builder.Property(w => w.Nome)
            .IsRequired()
            .HasMaxLength(200);

        builder.Property(w => w.Descricao)
            .IsRequired()
            .HasMaxLength(1000);

        builder.Property(w => w.DataRealizacao)
            .IsRequired();
    }
}
