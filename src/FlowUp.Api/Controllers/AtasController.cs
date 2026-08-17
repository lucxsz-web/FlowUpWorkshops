using FlowUp.Domain.DTOs;
using FlowUp.Domain.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace FlowUp.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AtasController : ControllerBase
{
    private readonly IAtaPresencaService _service;

    public AtasController(IAtaPresencaService service)
    {
        _service = service;
    }

    [HttpGet]
    [ProducesResponseType(typeof(IEnumerable<AtaPresencaResponseDto>), StatusCodes.Status200OK)]
    public async Task<IActionResult> ObterAtas()
    {
        var result = await _service.ObterAtasAsync();
        return Ok(result);
    }

    [HttpPost]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> RegistrarPresenca([FromBody] RegistrarPresencaDto dto)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);

        var sucesso = await _service.RegistrarPresencaAsync(dto);
        return sucesso ? Ok(new { mensagem = "Presença registrada com sucesso." }) 
                       : BadRequest(new { mensagem = "Não foi possível registrar a presença. Verifique os IDs informados." });
    }

    [HttpDelete("{colaboradorId:int}/{workshopId:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> RemoverPresenca(int colaboradorId, int workshopId)
    {
        var removido = await _service.RemoverPresencaAsync(colaboradorId, workshopId);
        return removido ? NoContent() : NotFound(new { mensagem = "Registro de presença não encontrado." });
    }
}
