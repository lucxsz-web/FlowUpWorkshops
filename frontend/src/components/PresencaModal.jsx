import { useMemo, useState } from "react";
import Modal from "./Modal";
import { registrarPresenca, removerPresenca } from "../api/workshops";

function iniciais(nome = "") {
  const partes = nome.trim().split(/\s+/);
  return ((partes[0]?.[0] ?? "") + (partes[1]?.[0] ?? "")).toUpperCase();
}

export default function PresencaModal({ workshopId, colaboradores, presentesIds, onClose, onPresencaAlterada }) {
  const [busca, setBusca] = useState("");
  const [carregandoId, setCarregandoId] = useState(null);
  const [erro, setErro] = useState(null);

  const colaboradoresFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    if (!termo) return colaboradores;
    return colaboradores.filter((c) => c.nome.toLowerCase().includes(termo));
  }, [colaboradores, busca]);

  async function alternarPresenca(colaborador) {
    setErro(null);
    setCarregandoId(colaborador.id);
    const estaPresente = presentesIds.has(colaborador.id);
    try {
      if (estaPresente) {
        await removerPresenca(workshopId, colaborador.id);
        onPresencaAlterada({ tipo: "remover", colaborador });
      } else {
        await registrarPresenca(workshopId, colaborador.id);
        onPresencaAlterada({ tipo: "adicionar", colaborador });
      }
    } catch (e) {
      setErro(
        e.response?.data?.message ??
          `Não foi possível ${estaPresente ? "remover" : "adicionar"} ${colaborador.nome}. Tente novamente.`
      );
    } finally {
      setCarregandoId(null);
    }
  }

  return (
    <Modal title="Gerenciar presença" onClose={onClose}>
      <p className="modal__hint">
        Marque quem participou deste workshop. As mudanças são salvas direto na API.
      </p>

      <input
        type="search"
        className="modal__search"
        placeholder="Buscar colaborador por nome..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        aria-label="Buscar colaborador"
      />

      {erro && <p className="modal__error" role="alert">{erro}</p>}

      <ul className="modal__list" data-testid="modal-lista-colaboradores">
        {colaboradoresFiltrados.length === 0 && (
          <li className="modal__empty">Nenhum colaborador encontrado.</li>
        )}
        {colaboradoresFiltrados.map((c) => {
          const presente = presentesIds.has(c.id);
          const carregando = carregandoId === c.id;
          return (
            <li className="modal__row" key={c.id}>
              <span className="avatar" aria-hidden="true">
                {iniciais(c.nome)}
              </span>
              <span className="people-list__name">{c.nome}</span>
              <button
                type="button"
                className={`btn btn--sm ${presente ? "btn--outline-danger" : "btn--outline"}`}
                onClick={() => alternarPresenca(c)}
                disabled={carregando}
                data-testid={presente ? "botao-remover-presenca" : "botao-adicionar-presenca"}
              >
                {carregando ? "Salvando..." : presente ? "Remover" : "Adicionar"}
              </button>
            </li>
          );
        })}
      </ul>
    </Modal>
  );
}
