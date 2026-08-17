import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { listarColaboradores } from "../api/colaboradores";
import { buscarWorkshop } from "../api/workshops";
import PresencaModal from "../components/PresencaModal";
import { EmptyState, ErrorState, LoadingState } from "../components/PageStates";
import {
  criarMapaColaboradores,
  formatarData,
  formatarHora,
  normalizarColaboradoresPresentes,
} from "../utils/normalize";

function iniciais(nome = "") {
  const partes = nome.trim().split(/\s+/);
  return ((partes[0]?.[0] ?? "") + (partes[1]?.[0] ?? "")).toUpperCase();
}

export default function WorkshopDetailPage() {
  const { id } = useParams();
  const [workshop, setWorkshop] = useState(null);
  const [colaboradoresList, setColaboradoresList] = useState([]);
  const [colaboradoresPorId, setColaboradoresPorId] = useState(new Map());
  const [erro, setErro] = useState(null);
  const [modalAberto, setModalAberto] = useState(false);

  async function carregar() {
    setErro(null);
    setWorkshop(null);
    try {
      const [workshopData, colaboradores] = await Promise.all([
        buscarWorkshop(id),
        listarColaboradores().catch(() => []),
      ]);
      setColaboradoresList(colaboradores);
      setColaboradoresPorId(criarMapaColaboradores(colaboradores));
      setWorkshop(workshopData);
    } catch (e) {
      setErro(e.message ?? "Erro desconhecido ao buscar o workshop.");
    }
  }

  useEffect(() => {
    carregar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const presentes = workshop
    ? normalizarColaboradoresPresentes(workshop.colaboradoresPresentes, colaboradoresPorId)
    : [];

  const presentesIds = new Set(presentes.map((c) => c.id));

  function handlePresencaAlterada({ tipo, colaborador }) {
    setWorkshop((atual) => {
      if (!atual) return atual;
      const atuaisIds = new Set(
        normalizarColaboradoresPresentes(atual.colaboradoresPresentes, colaboradoresPorId).map(
          (c) => c.id
        )
      );
      if (tipo === "adicionar") {
        atuaisIds.add(colaborador.id);
      } else {
        atuaisIds.delete(colaborador.id);
      }
      return {
        ...atual,
        colaboradoresPresentes: [...atuaisIds]
          .map((cid) => colaboradoresPorId.get(cid))
          .filter(Boolean),
      };
    });
  }

  return (
    <>
      <Link to="/workshops" className="back-link">
        ← Voltar para workshops
      </Link>

      {erro && <ErrorState message={erro} onRetry={carregar} />}
      {!erro && !workshop && <LoadingState label="Carregando workshop..." />}

      {!erro && workshop && (
        <div className="detail-card" data-testid="workshop-detalhe">
          <span className="detail-card__eyebrow">Detalhes do workshop</span>
          <h2 className="detail-card__title">{workshop.nome}</h2>

          <div className="detail-card__meta">
            <span>📅 {formatarData(workshop.dataRealizacao)}</span>
            <span>🕓 {formatarHora(workshop.dataRealizacao)}</span>
            <span>👥 {presentes.length} presentes</span>
          </div>

          <p className="detail-card__desc">{workshop.descricao}</p>

          <div className="attendee-section">
            <div className="attendee-section__header">
              <p className="card__title">Colaboradores presentes</p>
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => setModalAberto(true)}
                data-testid="botao-gerenciar-presenca"
              >
                Gerenciar presença
              </button>
            </div>

            {presentes.length === 0 ? (
              <EmptyState
                title="Nenhum colaborador presente registrado"
                description="Use o botão “Gerenciar presença” para marcar quem participou deste workshop."
              />
            ) : (
              <div className="attendee-grid">
                {presentes.map((c) => (
                  <div className="attendee-chip" key={c.id}>
                    <span className="avatar" aria-hidden="true">
                      {iniciais(c.nome)}
                    </span>
                    <span className="people-list__name">{c.nome}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {modalAberto && (
        <PresencaModal
          workshopId={id}
          colaboradores={colaboradoresList}
          presentesIds={presentesIds}
          onClose={() => setModalAberto(false)}
          onPresencaAlterada={handlePresencaAlterada}
        />
      )}
    </>
  );
}
