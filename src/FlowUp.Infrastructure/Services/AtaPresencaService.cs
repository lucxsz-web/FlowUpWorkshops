using FlowUp.Domain.DTOs;
using FlowUp.Domain.Entities;
using FlowUp.Domain.Interfaces;
using FlowUp.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace FlowUp.Infrastructure.Services;

public class AtaPresencaService : IAtaPresencaService
{
    private readonly ApplicationDbContext _context;

    public AtaPresencaService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<bool> RegistrarPresencaAsync(RegistrarPresencaDto dto)
    {
        var existeColaborador = await _context.Colaboradores.AnyAsync(c => c.Id == dto.ColaboradorId);
        var existeWorkshop = await _context.Workshops.AnyAsync(w => w.Id == dto.WorkshopId);

        if (!existeColaborador || !existeWorkshop)
            return false;

        var presencaExistente = await _context.AtasPresenca
            .AnyAsync(a => a.ColaboradorId == dto.ColaboradorId && a.WorkshopId == dto.WorkshopId);

        if (presencaExistente)
            return true; // Idempotente

        var ata = new AtaPresenca
        {
            ColaboradorId = dto.ColaboradorId,
            WorkshopId = dto.WorkshopId,
            DataRegistro = DateTime.UtcNow
        };

        _context.AtasPresenca.Add(ata);
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<bool> RemoverPresencaAsync(int colaboradorId, int workshopId)
    {
        var ata = await _context.AtasPresenca
            .FirstOrDefaultAsync(a => a.ColaboradorId == colaboradorId && a.WorkshopId == workshopId);

        if (ata == null) return false;

        _context.AtasPresenca.Remove(ata);
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<IEnumerable<AtaPresencaResponseDto>> ObterAtasAsync()
    {
        return await _context.AtasPresenca
            .AsNoTracking()
            .Select(a => new AtaPresencaResponseDto(
                a.ColaboradorId,
                a.Colaborador.Nome,
                a.WorkshopId,
                a.Workshop.Nome,
                a.DataRegistro
            ))
            .ToListAsync();
    }
}
