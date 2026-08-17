using FlowUp.Domain.DTOs;

namespace FlowUp.Domain.Interfaces;

public interface IWorkshopService
{
    Task<IEnumerable<WorkshopResponseDto>> ObterTodosAsync();
    Task<WorkshopDetailResponseDto?> ObterDetalhesPorIdAsync(int id);
    Task<WorkshopResponseDto> CriarAsync(WorkshopCreateDto dto);
    Task<bool> AtualizarAsync(int id, WorkshopUpdateDto dto);
    Task<bool> RemoverAsync(int id);
}
