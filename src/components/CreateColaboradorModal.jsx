import { useState } from "react";
import Modal from "./Modal";
import { criarColaborador } from "../api/colaboradores";

export default function CreateColaboradorModal({ onClose, onCreated }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro(null);
    setLoading(true);
    try {
      const payload = { nome };
      if (email && email.trim().length > 0) payload.email = email.trim();
      await criarColaborador(payload);
      onCreated && onCreated();
      onClose();
    } catch (err) {
      setErro(err.message ?? "Erro ao criar colaborador");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal title="Novo colaborador" onClose={onClose}>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Nome
          <input value={nome} onChange={(e) => setNome(e.target.value)} required />
        </label>

        <label>
          Email (opcional)
          <input
            type="text"
            placeholder="opcional"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        {erro && <p className="form__error">{erro}</p>}

        <div className="form__actions">
          <button type="button" className="btn btn--muted" onClick={onClose} disabled={loading}>
            Cancelar
          </button>
          <button type="submit" className="btn" disabled={loading}>
            {loading ? "Salvando..." : "Salvar colaborador"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
