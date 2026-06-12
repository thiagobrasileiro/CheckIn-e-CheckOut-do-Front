import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../services/api";

export function Postos() {
  const [postos, setPostos] = useState([]);
  const [posto, setPosto] = useState("");
  const [descricao, setDescricao] = useState("");
  const [postoEditando, setPostoEditando] = useState(null);
  const [mensagem, setMensagem] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const isAdmin = localStorage.getItem("tipo") === "ADMIN";

  useEffect(() => {
    const logado = localStorage.getItem("logado");

    if (!logado) {
      alert("Você precisa fazer login primeiro");
      navigate("/login");
      return;
    }

    carregarPostos();
  }, [navigate]);

  async function carregarPostos() {
    try {
      setLoading(true);
      const data = await apiFetch("/postos");
      setPostos(data || []);
    } catch (error) {
      console.error(error);
      setMensagem("Erro ao carregar postos.");
    } finally {
      setLoading(false);
    }
  }

  async function salvarPosto(event) {
    event.preventDefault();

    try {
      const editando = Boolean(postoEditando);

      await apiFetch(editando ? `/postos/${postoEditando.id}` : "/postos", {
        method: editando ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ posto, descricao }),
      });

      limparFormulario();
      setMensagem(editando ? "Posto atualizado com sucesso!" : "Posto cadastrado com sucesso!");
      carregarPostos();
    } catch (error) {
      console.error(error);
      setMensagem(error.message || "Erro ao salvar posto.");
    }
  }

  function editarPosto(postoSelecionado) {
    setPostoEditando(postoSelecionado);
    setPosto(postoSelecionado.posto || "");
    setDescricao(postoSelecionado.descricao || "");
    setMensagem("Editando posto selecionado.");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function limparFormulario() {
    setPosto("");
    setDescricao("");
    setPostoEditando(null);
  }

  function irParaCheckin(postoSelecionado) {
    localStorage.setItem("postoSelecionado", postoSelecionado.id);
    localStorage.setItem("postoSelecionadoNome", postoSelecionado.posto);
    navigate("/checkin");
  }

  function irParaCheckout(postoSelecionado) {
    localStorage.setItem("postoSelecionado", postoSelecionado.id);
    localStorage.setItem("postoSelecionadoNome", postoSelecionado.posto);
    navigate("/checkout");
  }

  return (
    <div className="fire-shell min-h-screen px-4 py-10">
      <main className="mx-auto max-w-6xl">
        <section className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex rounded-full bg-fire-100 px-3 py-1 text-xs font-black uppercase text-fire-700">
              Área privada
            </span>
            <h2 className="mt-3 text-4xl font-black text-rescue-ink">Postos de atendimento</h2>
            <p className="mt-2 max-w-2xl font-medium text-slate-600">
              {isAdmin 
                ? "Cadastre, edite e registre entrada ou saída da equipe com foto." 
                : "Registre entrada ou saída da equipe com foto."}
            </p>
          </div>
          <div className="rounded-2xl bg-fire-700 px-5 py-4 text-white shadow-command">
            <p className="m-0 text-sm font-bold text-fire-100">Total ativo</p>
            <strong className="text-3xl">{postos.length}</strong>
          </div>
        </section>

        {isAdmin && (
          <form onSubmit={salvarPosto} className="fire-panel mb-8 grid gap-3 rounded-3xl p-5 md:grid-cols-[1fr_1.4fr_auto_auto]">
            <input
              placeholder="Nome do posto"
              value={posto}
              onChange={(e) => setPosto(e.target.value)}
              required
              className="fire-input"
            />

            <input
              placeholder="Descrição"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              required
              className="fire-input"
            />

            <button type="submit" className="fire-button">
              {postoEditando ? "Salvar edição" : "Cadastrar posto"}
            </button>

            {postoEditando && (
              <button type="button" className="fire-button gold-button" onClick={limparFormulario}>
                Cancelar
              </button>
            )}
          </form>
        )}

        {loading && <p className="font-bold text-fire-700">Carregando postos...</p>}
        {mensagem && <p className="mb-4 font-bold text-fire-700">{mensagem}</p>}

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {postos.map((postoItem, index) => (
            <article key={postoItem.id} className="fire-panel rounded-3xl p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-fire-600 font-black text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="rounded-full bg-rescue-gold px-3 py-1 text-xs font-black uppercase text-fire-900">
                  Operacional
                </span>
              </div>

              <h3 className="mb-2 mt-5 text-2xl font-black text-rescue-ink">{postoItem.posto}</h3>
              <p className="min-h-12 text-sm font-medium text-slate-600">{postoItem.descricao}</p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <button className="fire-button" onClick={() => irParaCheckin(postoItem)}>
                  Check-in
                </button>

                <button className="fire-button gold-button" onClick={() => irParaCheckout(postoItem)}>
                  Check-out
                </button>
              </div>

              {isAdmin && (
                <button
                  className="mt-3 w-full rounded-xl border border-fire-100 bg-white px-4 py-3 font-black text-fire-700 transition hover:bg-fire-50"
                  onClick={() => editarPosto(postoItem)}
                >
                  Editar posto
                </button>
              )}
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

export default Postos;
