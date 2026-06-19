import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../services/api";
import { criarPreviewImagem, salvarRegistroLocal } from "../services/registrosPostos";

export function Checkout() {
  const navigate = useNavigate();

  const [postoId, setPostoId] = useState(null);
  const [postoNome, setPostoNome] = useState("");
  const [foto, setFoto] = useState(null);
  const [preventoes, setPreventoes] = useState("");
  const [queimaduras, setQueimaduras] = useState("");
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

  async function handleCheckout(event) {
    event.preventDefault();

    if (!foto) {
      setMensagem("Envie uma foto para confirmar o check-out.");
      return;
    }

    if (preventoes === "" || queimaduras === "") {
      setMensagem("Por favor, preencha todos os campos estatísticos.");
      return;
    }

    const valPreventoes = parseInt(preventoes);
    const valQueimaduras = parseInt(queimaduras);

    if (valPreventoes < 0 || valQueimaduras < 0) {
      setMensagem("Os valores estatísticos não podem ser negativos.");
      return;
    }

    const formData = new FormData();
    formData.append("postoId", postoId);
    formData.append("PostoId", postoId);
    formData.append("foto", foto);
    formData.append("dataHoraMillis", foto.lastModified);
    formData.append("preventoes", valPreventoes);
    formData.append("queimaduras", valQueimaduras);

    try {
      setLoading(true);
      const fotoPreview = await criarPreviewImagem(foto);
      const data = await apiFetch("/check/out", {
        method: "POST",
        body: formData,
      });

      salvarRegistroLocal({
        tipo: "checkout",
        postoId,
        postoNome,
        usuario: data.usuario || localStorage.getItem("usuario_nome") || "Operador",
        horario: data.horario || new Date().toISOString(),
        preventoes: valPreventoes,
        queimaduras: valQueimaduras,
        fotoPreview,
      });

      const horario = data?.horario || new Date().toISOString();
      const usuario = data?.usuario || localStorage.getItem("usuario_nome") || "Operador";
      const posto = data?.posto || postoNome;
      const dataFormatada = new Date(horario).toLocaleString("pt-BR");
      setMensagem(`Check-out realizado por ${usuario} no ${posto} às ${dataFormatada}`);
      setTimeout(() => navigate("/postos"), 2000);
    } catch (error) {
      console.error(error);
      setMensagem(error.message || "Erro ao realizar check-out.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fire-shell grid min-h-screen place-items-center px-4 py-10">
      <form onSubmit={handleCheckout} className="fire-panel w-full max-w-xl rounded-3xl p-8">
        <span className="inline-flex rounded-full bg-fire-100 px-3 py-1 text-xs font-black uppercase text-fire-700">
          Registro de saída
        </span>
        <h1 className="mb-2 mt-4 text-3xl font-black text-rescue-ink">Check-out</h1>
        <p className="mb-6 text-sm font-medium text-slate-600">
          Posto selecionado: <strong>{postoNome}</strong>
        </p>

        <label className="mb-2 block text-sm font-black text-slate-700">Foto de encerramento</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFoto(e.target.files[0])}
          required
          className="fire-input"
        />

        {foto && (
          <p className="mt-3 text-sm font-bold text-slate-500">
            Arquivo selecionado: {foto.name}
          </p>
        )}

        <div className="mt-6 border-t border-slate-100 pt-6">
          <h2 className="mb-4 text-lg font-black text-rescue-ink">Estatísticas do Plantão (Obrigatório)</h2>
          
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-black text-slate-700 uppercase tracking-wide">
                Prevenções Feitas
              </label>
              <input
                type="number"
                min="0"
                placeholder="0"
                value={preventoes}
                onChange={(e) => setPreventoes(e.target.value)}
                required
                className="fire-input"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-black text-slate-700 uppercase tracking-wide">
                Queimaduras (Água-Viva)
              </label>
              <input
                type="number"
                min="0"
                placeholder="0"
                value={queimaduras}
                onChange={(e) => setQueimaduras(e.target.value)}
                required
                className="fire-input"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button type="submit" disabled={loading} className="fire-button">
            {loading ? "Enviando..." : "Finalizar check-out"}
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

export default Checkout;
