namespace FlowUp.Domain.Entities;

public class Colaborador
{
    public int Id { get; set; }
    public string Nome { get; set; } = string.Empty;

    public ICollection<AtaPresenca> AtasPresenca { get; set; } = new List<AtaPresenca>();
}
