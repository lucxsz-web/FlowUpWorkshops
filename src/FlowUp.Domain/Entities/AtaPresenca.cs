namespace FlowUp.Domain.Entities;

public class AtaPresenca
{
    public int ColaboradorId { get; set; }
    public Colaborador Colaborador { get; set; } = null!;

    public int WorkshopId { get; set; }
    public Workshop Workshop { get; set; } = null!;

    public DateTime DataRegistro { get; set; } = DateTime.UtcNow;
}
