using System.ComponentModel.DataAnnotations;

namespace FlowUp.Domain.DTOs;

public record WorkshopCreateDto(
    [Required(ErrorMessage = "O nome é obrigatório.")]
    [StringLength(200, MinimumLength = 2, ErrorMessage = "O nome deve ter entre 2 e 200 caracteres.")]
    string Nome,

    [Required(ErrorMessage = "A data de realização é obrigatória.")]
    DateTime DataRealizacao,

    [Required(ErrorMessage = "A descrição é obrigatória.")]
    [StringLength(1000, ErrorMessage = "A descrição não pode exceder 1000 caracteres.")]
    string Descricao
);

public record WorkshopUpdateDto(
    [Required(ErrorMessage = "O nome é obrigatório.")]
    [StringLength(200, MinimumLength = 2, ErrorMessage = "O nome deve ter entre 2 e 200 caracteres.")]
    string Nome,

    [Required(ErrorMessage = "A data de realização é obrigatória.")]
    DateTime DataRealizacao,

    [Required(ErrorMessage = "A descrição é obrigatória.")]
    [StringLength(1000, ErrorMessage = "A descrição não pode exceder 1000 caracteres.")]
    string Descricao
);

public record WorkshopResponseDto(
    int Id,
    string Nome,
    DateTime DataRealizacao,
    string Descricao,
    int TotalParticipantes
);

public record WorkshopDetailResponseDto(
    int Id,
    string Nome,
    DateTime DataRealizacao,
    string Descricao,
    List<ColaboradorResponseDto> ColaboradoresPresentes
);
