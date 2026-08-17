using FlowUp.Domain.DTOs;
using FlowUp.Domain.Entities;
using FlowUp.Domain.Interfaces;
using FlowUp.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace FlowUp.Infrastructure.Services;

public class WorkshopService : IWorkshopService
{
    private readonly ApplicationDbContext _context;

    public WorkshopService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<WorkshopResponseDto>> ObterTodosAsync()
    {
        return await _context.Workshops
            .AsNoTracking()
            .OrderByDescending(w => w.DataRealizacao)
            .Select(w => new WorkshopResponseDto(
                w.Id,
                w.Nome,
                w.DataRealizacao,
                w.Descricao,
                w.AtasPresenca.Count
            ))
            .ToListAsync();
    }

    public async Task<WorkshopDetailResponseDto?> ObterDetalhesPorIdAsync(int id)
    {
        return await _context.Workshops
            .AsNoTracking()
            .Where(w => w.Id == id)
            .Select(w => new WorkshopDetailResponseDto(
                w.Id,
                w.Nome,
                w.DataRealizacao,
                w.Descricao,
                w.AtasPresenca.Select(a => new ColaboradorResponseDto(
                    a.Colaborador.Id,
                    a.Colaborador.Nome,
                    a.Colaborador.AtasPresenca.Count
                )).ToList()
            ))
            .FirstOrDefaultAsync();
    }

    public async Task<WorkshopResponseDto> CriarAsync(WorkshopCreateDto dto)
    {
        var workshop = new Workshop
        {
            Nome = dto.Nome.Trim(),
            DataRealizacao = DateTime.SpecifyKind(dto.DataRealizacao, DateTimeKind.Utc),
            Descricao = dto.Descricao.Trim()
        };

        _context.Workshops.Add(workshop);
        await _context.SaveChangesAsync();

        return new WorkshopResponseDto(
            workshop.Id,
            workshop.Nome,
            workshop.DataRealizacao,
            workshop.Descricao,
            0
        );
    }

    public async Task<bool> AtualizarAsync(int id, WorkshopUpdateDto dto)
    {
        var workshop = await _context.Workshops.FindAsync(id);
        if (workshop == null) return false;

        workshop.Nome = dto.Nome.Trim();
        workshop.DataRealizacao = DateTime.SpecifyKind(dto.DataRealizacao, DateTimeKind.Utc);
        workshop.Descricao = dto.Descricao.Trim();

        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<bool> RemoverAsync(int id)
    {
        var workshop = await _context.Workshops.FindAsync(id);
        if (workshop == null) return false;

        _context.Workshops.Remove(workshop);
        await _context.SaveChangesAsync();
        return true;
    }
}
