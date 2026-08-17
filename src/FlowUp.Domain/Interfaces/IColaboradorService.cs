using FlowUp.Domain.DTOs;

namespace FlowUp.Domain.Interfaces;

public interface IColaboradorService
{
    Task<IEnumerable<ColaboradorResponseDto>> ObterTodosAsync();
    Task<ColaboradorResponseDto?> ObterPorIdAsync(int id);
    Task<ColaboradorResponseDto> CriarAsync(ColaboradorCreateDto dto);
    Task<bool> AtualizarAsync(int id, ColaboradorUpdateDto dto);
    Task<bool> RemoverAsync(int id);
}
