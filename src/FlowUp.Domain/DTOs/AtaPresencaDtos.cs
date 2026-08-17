using System.ComponentModel.DataAnnotations;

namespace FlowUp.Domain.DTOs;

public record RegistrarPresencaDto(
    [Required(ErrorMessage = "O ID do colaborador é obrigatório.")]
    int ColaboradorId,

    [Required(ErrorMessage = "O ID do workshop é obrigatório.")]
    int WorkshopId
);

public record AtaPresencaResponseDto(
    int ColaboradorId,
    string ColaboradorNome,
    int WorkshopId,
    string WorkshopNome,
    DateTime DataRegistro
);
