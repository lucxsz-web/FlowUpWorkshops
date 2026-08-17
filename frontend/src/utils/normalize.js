/**
 * A API pode retornar `colaboradoresPresentes` como uma lista de objetos
 * completos ({ id, nome, ... }) ou como uma lista simples de ids.
 * Esta função normaliza os dois formatos, cruzando com o mapa de
 * colaboradores (id -> colaborador) quando necessário para resolver o nome.
 */
export function normalizarColaboradoresPresentes(colaboradoresPresentes, colaboradoresPorId) {
  if (!Array.isArray(colaboradoresPresentes)) return [];

  return colaboradoresPresentes
    .map((item) => {
      if (item && typeof item === "object") {
        return colaboradoresPorId?.get(item.id) ?? item;
      }
      // item é um id (number ou string)
      return colaboradoresPorId?.get(item) ?? { id: item, nome: `Colaborador #${item}` };
    })
    .filter(Boolean);
}

export function criarMapaColaboradores(colaboradores) {
  return new Map((colaboradores ?? []).map((c) => [c.id, c]));
}

export function formatarData(isoString) {
  if (!isoString) return "—";
  const data = new Date(isoString);
  if (Number.isNaN(data.getTime())) return "—";
  return data.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export function formatarHora(isoString) {
  if (!isoString) return "";
  const data = new Date(isoString);
  if (Number.isNaN(data.getTime())) return "";
  return data.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}
