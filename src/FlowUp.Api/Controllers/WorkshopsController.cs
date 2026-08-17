using FlowUp.Domain.DTOs;
using FlowUp.Domain.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace FlowUp.Api.Controllers;

public record AdicionarColaboradorAoWorkshopDto(int ColaboradorId);

[ApiController]
[Route("api/[controller]")]
public class WorkshopsController : ControllerBase
{
    private readonly IWorkshopService _service;
    private readonly IAtaPresencaService _ataService;

    public WorkshopsController(IWorkshopService service, IAtaPresencaService ataService)
    {
        _service = service;
        _ataService = ataService;
    }

    [HttpGet]
    [ProducesResponseType(typeof(IEnumerable<WorkshopResponseDto>), StatusCodes.Status200OK)]
    public async Task<IActionResult> ObterTodos()
    {
        var result = await _service.ObterTodosAsync();
        return Ok(result);
    }

    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(WorkshopDetailResponseDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> ObterPorId(int id)
    {
        var result = await _service.ObterDetalhesPorIdAsync(id);
        return result != null ? Ok(result) : NotFound(new { mensagem = "Workshop não encontrado." });
    }

    [HttpPost]
    [ProducesResponseType(typeof(WorkshopResponseDto), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> Criar([FromBody] WorkshopCreateDto dto)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);

        var result = await _service.CriarAsync(dto);
        return CreatedAtAction(nameof(ObterPorId), new { id = result.Id }, result);
    }

    [HttpPut("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> Atualizar(int id, [FromBody] WorkshopUpdateDto dto)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);

        var atualizado = await _service.AtualizarAsync(id, dto);
        return atualizado ? NoContent() : NotFound(new { mensagem = "Workshop não encontrado." });
    }

    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Remover(int id)
    {
        var removido = await _service.RemoverAsync(id);
        return removido ? NoContent() : NotFound(new { mensagem = "Workshop não encontrado." });
    }

    // Endpoints específicos para gerenciamento de participantes pelo Frontend
    [HttpPost("{id:int}/colaboradores")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> AdicionarParticipante(int id, [FromBody] AdicionarColaboradorAoWorkshopDto request)
    {
        var sucesso = await _ataService.RegistrarPresencaAsync(new RegistrarPresencaDto(request.ColaboradorId, id));
        return sucesso ? Ok(new { mensagem = "Presença registrada com sucesso." }) 
                       : BadRequest(new { mensagem = "Não foi possível registrar a presença. Verifique os IDs." });
    }

    [HttpDelete("{id:int}/colaboradores/{colaboradorId:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> RemoverParticipante(int id, int colaboradorId)
    {
        var removido = await _ataService.RemoverPresencaAsync(colaboradorId, id);
        return removido ? NoContent() : NotFound(new { mensagem = "Presença não encontrada." });
    }
}