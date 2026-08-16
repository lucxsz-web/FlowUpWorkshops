import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { listarColaboradores, removerColaborador } from "../api/colaboradores";
import { listarWorkshops } from "../api/workshops";
import { EmptyState, ErrorState, LoadingState } from "../components/PageStates";
import CreateColaboradorModal from "../components/CreateColaboradorModal";

function iniciais(nome = "") {
  const partes = nome.trim().split(/\s+/);
  return ((partes[0]?.[0] ?? "") + (partes[1]?.[0] ?? "")).toUpperCase();
}

export default function ColaboradoresPage() {
  const [colaboradores, setColaboradores] = useState(null);
  const [erro, setErro] = useState(null);
  const [showCreate, setShowCreate] = useState(false);

  async function carregar() {
    setErro(null);
    setColaboradores(null);
    try {
      const [data, workshops] = await Promise.all([listarColaboradores(), listarWorkshops().catch(() => [])]);

      // Calcular totalWorkshopsParticipados a partir dos workshops caso a API não forneça
      const presencasPorColaborador = new Map();
      (workshops ?? []).forEach((w) => {
        const presentes = Array.isArray(w.colaboradoresPresentes) ? w.colaboradoresPresentes : [];
        presentes.forEach((p) => {
          const id = p?.id ?? p;
          presencasPorColaborador.set(id, (presencasPorColaborador.get(id) || 0) + 1);
        });
      });

      const enriched = (data ?? []).map((c) => ({
        ...c,
        totalWorkshopsParticipados:
          c.totalWorkshopsParticipados ?? presencasPorColaborador.get(c.id) ?? 0,
      }));

      setColaboradores(enriched);
    } catch (e) {
      setErro(e.message ?? "Erro desconhecido ao buscar colaboradores.");
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  const chartData = (colaboradores ?? [])
    .map((c) => ({
      nome: c.nome,
      workshops: c.totalWorkshopsParticipados ?? 0,
    }))
    .sort((a, b) => b.workshops - a.workshops);

  const sortedColaboradores = (colaboradores ?? [])
    .slice()
    .sort((a, b) => (b.totalWorkshopsParticipados ?? 0) - (a.totalWorkshopsParticipados ?? 0));

  async function handleDeleteColaborador(id) {
    if (!window.confirm("Tem certeza que deseja remover este colaborador?")) return;
    try {
      await removerColaborador(id);
      carregar();
    } catch (e) {
      alert(e.message ?? "Erro ao remover colaborador.");
    }
  }

  return (
    <>
      <div className="page-header">
        <div>
          <span className="page-header__eyebrow">Tela 1 · Colaboradores</span>
          <h2>Lista de colaboradores</h2>
          <p className="page-header__desc">
            Todas as pessoas colaboradoras cadastradas e sua participação acumulada nos
            workshops trimestrais.
          </p>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {colaboradores && (
            <span className="page-header__count">{colaboradores.length} colaboradores</span>
          )}
          <button className="btn" onClick={() => setShowCreate(true)}>
            + Novo colaborador
          </button>
        </div>
      </div>

      {/** Create modal */}
      {typeof showCreate !== "undefined" && showCreate && (
        <CreateColaboradorModal onClose={() => setShowCreate(false)} onCreated={carregar} />
      )}

      {erro && <ErrorState message={erro} onRetry={carregar} />}
      {!erro && !colaboradores && <LoadingState label="Carregando colaboradores..." />}

      {!erro && colaboradores && colaboradores.length === 0 && (
        <EmptyState
          title="Nenhum colaborador cadastrado"
          description="Assim que colaboradores forem cadastrados na API, eles aparecem aqui."
        />
      )}

      {!erro && colaboradores && colaboradores.length > 0 && (
        <div className="split-layout">
          <div className="card" data-testid="colaboradores-lista">
            <p className="card__title">Todos os colaboradores</p>
            <p className="card__subtitle">Ordenados por maior participação em workshops</p>
            <ul className="people-list">
              {sortedColaboradores.map((c) => (
                <li className="people-list__row" key={c.id}>
                  <span className="avatar" aria-hidden="true">
                    {iniciais(c.nome)}
                  </span>
                  <div>
                    <p className="people-list__name">{c.nome}</p>
                    <p className="people-list__meta">
                      {(c.totalWorkshopsParticipados ?? 0)} {(c.totalWorkshopsParticipados ?? 0) === 1 ? "workshop" : "workshops"}
                    </p>
                  </div>
                  <span className="badge">{c.totalWorkshopsParticipados ?? 0}</span>
                  <button
                    className="btn btn--danger"
                    onClick={() => handleDeleteColaborador(c.id)}
                    aria-label={`Remover ${c.nome}`}
                  >
                    🗑
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="card" data-testid="grafico-barras">
            <p className="card__title">Participação por colaborador</p>
            <p className="card__subtitle">Quantidade de workshops que cada pessoa participou</p>
            <ResponsiveContainer width="100%" height={Math.max(220, chartData.length * 34)}>
              <BarChart data={chartData} layout="vertical" margin={{ left: 8, right: 16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" horizontal={false} />
                <XAxis type="number" allowDecimals={false} stroke="var(--ink-soft)" fontSize={12} />
                <YAxis
                  type="category"
                  dataKey="nome"
                  width={110}
                  stroke="var(--ink-soft)"
                  fontSize={12}
                  tickFormatter={(v) => (v.length > 14 ? `${v.slice(0, 13)}…` : v)}
                />
                <Tooltip
                  cursor={{ fill: "var(--sky-soft)" }}
                  contentStyle={{
                    borderRadius: 10,
                    border: "1px solid var(--line)",
                    fontFamily: "var(--font-body)",
                    fontSize: 13,
                  }}
                />
                <Bar dataKey="workshops" fill="var(--teal)" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </>
  );
}
