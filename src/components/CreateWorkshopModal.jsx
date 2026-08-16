import { useState } from "react";
import Modal from "./Modal";
import { criarWorkshop } from "../api/workshops";

export default function CreateWorkshopModal({ onClose, onCreated }) {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [dataRealizacao, setDataRealizacao] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro(null);
    setLoading(true);
    try {
      const payload = { nome, descricao, dataRealizacao };
      await criarWorkshop(payload);
      onCreated && onCreated();
      onClose();
    } catch (err) {
      setErro(err.message ?? "Erro ao criar workshop");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal title="Novo workshop" onClose={onClose}>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Nome
          <input value={nome} onChange={(e) => setNome(e.target.value)} required />
        </label>

        <label>
          Descrição
          <textarea value={descricao} onChange={(e) => setDescricao(e.target.value)} />
        </label>

        <label>
          Data de realização
          <input
            type="date"
            value={dataRealizacao}
            onChange={(e) => setDataRealizacao(e.target.value)}
          />
        </label>

        {erro && <p className="form__error">{erro}</p>}

        <div className="form__actions">
          <button type="button" className="btn btn--muted" onClick={onClose} disabled={loading}>
            Cancelar
          </button>
          <button type="submit" className="btn" disabled={loading}>
            {loading ? "Salvando..." : "Salvar workshop"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
