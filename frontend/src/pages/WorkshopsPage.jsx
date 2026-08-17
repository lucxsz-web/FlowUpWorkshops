import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { listarWorkshops, removerWorkshop } from "../api/workshops";
import { EmptyState, ErrorState, LoadingState } from "../components/PageStates";
import { formatarData } from "../utils/normalize";
import CreateWorkshopModal from "../components/CreateWorkshopModal";

export default function WorkshopsPage() {
  const [workshops, setWorkshops] = useState(null);
  const [erro, setErro] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const navigate = useNavigate();

  async function carregar() {
    setErro(null);
    setWorkshops(null);
    try {
      const data = await listarWorkshops();
      setWorkshops(data);
    } catch (e) {
      setErro(e.message ?? "Erro desconhecido ao buscar workshops.");
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  const chartData = (workshops ?? []).map((w) => ({
    nome: w.nome,
    colaboradores: contarPresencas(w),
  }));

  function contarPresencas(w) {
    if (!w) return 0;
    if (Array.isArray(w.colaboradoresPresentes)) return w.colaboradoresPresentes.length;
    if (Array.isArray(w.colaboradores)) return w.colaboradores.length;
    if (w.colaboradoresPresentes && typeof w.colaboradoresPresentes === "object")
      return Object.keys(w.colaboradoresPresentes).length;
    if (w.colaboradores && typeof w.colaboradores === "object") return Object.keys(w.colaboradores).length;
    return 0;
  }

  const totalPresencas = chartData.reduce((acc, w) => acc + w.colaboradores, 0);

  async function handleDeleteWorkshop(id) {
    if (!window.confirm("Tem certeza que deseja remover este workshop?")) return;
    try {
      await removerWorkshop(id);
      carregar();
    } catch (e) {
      alert(e.message ?? "Erro ao remover workshop.");
    }
  }

  return (
    <>
      <div className="page-header">
        <div>
          <span className="page-header__eyebrow">Tela 2 · Workshops</span>
          <h2>Lista de workshops</h2>
          <p className="page-header__desc">
            Clique em um workshop para ver os detalhes e a lista de colaboradores presentes.
          </p>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {workshops && <span className="page-header__count">{workshops.length} workshops</span>}
          <button className="btn" onClick={() => setShowCreate(true)}>
            + Novo workshop
          </button>
        </div>
      </div>

      {showCreate && (
        <CreateWorkshopModal onClose={() => setShowCreate(false)} onCreated={carregar} />
      )}

      {erro && <ErrorState message={erro} onRetry={carregar} />}
      {!erro && !workshops && <LoadingState label="Carregando workshops..." />}

      {!erro && workshops && workshops.length === 0 && (
        <EmptyState
          title="Nenhum workshop cadastrado"
          description="Assim que um workshop for criado na API, ele aparece aqui."
        />
      )}

      {!erro && workshops && workshops.length > 0 && (
        <div className="split-layout">
          <div className="workshop-grid" data-testid="workshops-lista">
            {workshops.map((w) => (
              <article
                key={w.id}
                className="workshop-card"
                role="button"
                tabIndex={0}
                onClick={() => navigate(`/workshops/${w.id}`)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") navigate(`/workshops/${w.id}`);
                }}
              >
                <span className="workshop-card__date">{formatarData(w.dataRealizacao)}</span>
                <h3 className="workshop-card__name">{w.nome}</h3>
                <p className="workshop-card__desc">{w.descricao}</p>
                <div className="workshop-card__footer">
                  <span>
                    {contarPresencas(w)} presentes
                  </span>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span>Ver detalhes →</span>
                    <button
                      className="btn btn--danger"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteWorkshop(w.id);
                      }}
                      aria-label={`Remover workshop ${w.nome}`}
                    >
                      🗑
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="card" data-testid="grafico-pizza">
            <p className="card__title">Colaboradores por workshop</p>
            <p className="card__subtitle">Quantidade de presenças por evento</p>
            {totalPresencas === 0 ? (
              <p className="chart-legend-note">
                Ainda não há colaboradores marcados como presentes em nenhum workshop.
              </p>
            ) : (
              <ul className="chart-list">
                {chartData.map((entry) => (
                  <li className="chart-list__row" key={entry.nome}>
                    <span className="chart-list__name">{entry.nome}</span>
                    <span className="badge">{entry.colaboradores}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </>
  );
}
