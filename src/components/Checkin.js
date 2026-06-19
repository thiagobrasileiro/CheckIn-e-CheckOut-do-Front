import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../services/api";
import { criarPreviewImagem, salvarRegistroLocal } from "../services/registrosPostos";

export function Checkin() {
  const navigate = useNavigate();

  const [postoId, setPostoId] = useState(null);
  const [postoNome, setPostoNome] = useState("");
  const [arquivo, setArquivo] = useState(null);
  const [mensagem, setMensagem] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const logado = localStorage.getItem("logado");
    const postoSalvo = localStorage.getItem("postoSelecionado");
    const nomeSalvo = localStorage.getItem("postoSelecionadoNome");

    if (!logado) {
      alert("Você precisa fazer login primeiro");
      navigate("/login");
      return;
    }

    if (!postoSalvo) {
      alert("Nenhum posto selecionado!");
      navigate("/postos");
      return;
    }

    setPostoId(postoSalvo);
    setPostoNome(nomeSalvo || `Posto ${postoSalvo}`);
  }, [navigate]);

  async function handleCheckin(event) {
    event.preventDefault();

    if (!arquivo) {
      setMensagem("Envie uma foto para confirmar o check-in.");
      return;
    }

    const formData = new FormData();
    formData.append("postoId", postoId);
    formData.append("PostoId", postoId);
    formData.append("foto", arquivo);
    formData.append("dataHoraMillis", arquivo.lastModified);

    try {
      setLoading(true);
      const fotoPreview = await criarPreviewImagem(arquivo);
      const data = await apiFetch("/check/in", {
        method: "POST",
        body: formData,
      });

      salvarRegistroLocal({
        tipo: "checkin",
        postoId,
        postoNome,
        usuario: data.usuario || localStorage.getItem("usuario_nome") || "Operador",
        horario: data.horario || new Date().toISOString(),
        fotoPreview,
      });

      const horario = data?.horario || new Date().toISOString();
      const usuario = data?.usuario || localStorage.getItem("usuario_nome") || "Operador";
      const posto = data?.posto || postoNome;
      const dataFormatada = new Date(horario).toLocaleString("pt-BR");
      setMensagem(`Check-in realizado por ${usuario} no ${posto} às ${dataFormatada}`);
      setTimeout(() => navigate("/postos"), 2000);
    } catch (error) {
      console.error(error);
      setMensagem(error.message || "Erro ao realizar check-in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fire-shell grid min-h-screen place-items-center px-4 py-10">
      <form onSubmit={handleCheckin} className="fire-panel w-full max-w-xl rounded-3xl p-8">
        <span className="inline-flex rounded-full bg-fire-100 px-3 py-1 text-xs font-black uppercase text-fire-700">
          Registro de entrada
        </span>
        <h1 className="mb-2 mt-4 text-3xl font-black text-rescue-ink">Check-in</h1>
        <p className="mb-6 text-sm font-medium text-slate-600">
          Posto selecionado: <strong>{postoNome}</strong>
        </p>

        <label className="mb-2 block text-sm font-black text-slate-700">Foto de confirmação</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setArquivo(e.target.files[0])}
          required
          className="fire-input"
        />

        {arquivo && (
          <p className="mt-3 text-sm font-bold text-slate-500">
            Arquivo selecionado: {arquivo.name}
          </p>
        )}

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button type="submit" disabled={loading} className="fire-button">
            {loading ? "Enviando..." : "Confirmar check-in"}
          </button>
          <button type="button" className="fire-button gold-button" onClick={() => navigate("/postos")}>
            Voltar
          </button>
        </div>

        {mensagem && <p className="mt-4 text-center text-sm font-bold text-fire-700">{mensagem}</p>}
      </form>
    </div>
  );
}

export default Checkin;
