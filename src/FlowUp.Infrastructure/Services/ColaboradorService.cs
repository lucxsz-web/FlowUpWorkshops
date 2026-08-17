using FlowUp.Domain.DTOs;
using FlowUp.Domain.Entities;
using FlowUp.Domain.Interfaces;
using FlowUp.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace FlowUp.Infrastructure.Services;

public class ColaboradorService : IColaboradorService
{
    private readonly ApplicationDbContext _context;

    public ColaboradorService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<ColaboradorResponseDto>> ObterTodosAsync()
    {
        return await _context.Colaboradores
            .AsNoTracking()
            .Select(c => new ColaboradorResponseDto(
                c.Id,
                c.Nome,
                c.AtasPresenca.Count
            ))
            .ToListAsync();
    }

    public async Task<ColaboradorResponseDto?> ObterPorIdAsync(int id)
    {
        return await _context.Colaboradores
            .AsNoTracking()
            .Where(c => c.Id == id)
            .Select(c => new ColaboradorResponseDto(
                c.Id,
                c.Nome,
                c.AtasPresenca.Count
            ))
            .FirstOrDefaultAsync();
    }

    public async Task<ColaboradorResponseDto> CriarAsync(ColaboradorCreateDto dto)
    {
        var colaborador = new Colaborador { Nome = dto.Nome.Trim() };
        _context.Colaboradores.Add(colaborador);
        await _context.SaveChangesAsync();

        return new ColaboradorResponseDto(colaborador.Id, colaborador.Nome, 0);
    }

    public async Task<bool> AtualizarAsync(int id, ColaboradorUpdateDto dto)
    {
        var colaborador = await _context.Colaboradores.FindAsync(id);
        if (colaborador == null) return false;

        colaborador.Nome = dto.Nome.Trim();
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<bool> RemoverAsync(int id)
    {
        var colaborador = await _context.Colaboradores.FindAsync(id);
        if (colaborador == null) return false;

        _context.Colaboradores.Remove(colaborador);
        await _context.SaveChangesAsync();
        return true;
    }
}
