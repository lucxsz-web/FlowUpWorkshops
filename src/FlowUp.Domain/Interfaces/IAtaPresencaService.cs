using FlowUp.Domain.DTOs;

namespace FlowUp.Domain.Interfaces;

public interface IAtaPresencaService
{
    Task<bool> RegistrarPresencaAsync(RegistrarPresencaDto dto);
    Task<bool> RemoverPresencaAsync(int colaboradorId, int workshopId);
    Task<IEnumerable<AtaPresencaResponseDto>> ObterAtasAsync();
}
