using System.ComponentModel.DataAnnotations;

namespace FlowUp.Domain.DTOs;

public record ColaboradorCreateDto(
    [Required(ErrorMessage = "O nome é obrigatório.")]
    [StringLength(150, MinimumLength = 2, ErrorMessage = "O nome deve ter entre 2 e 150 caracteres.")]
    string Nome
);

public record ColaboradorUpdateDto(
    [Required(ErrorMessage = "O nome é obrigatório.")]
    [StringLength(150, MinimumLength = 2, ErrorMessage = "O nome deve ter entre 2 e 150 caracteres.")]
    string Nome
);

public record ColaboradorResponseDto(
    int Id,
    string Nome,
    int TotalWorkshopsParticipados
);
