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

  async function excluirPosto(id) {
    if (!window.confirm("Deseja realmente excluir este posto?")) {
      return;
    }

    try {
      await apiFetch(`/postos/${id}`, {
        method: "DELETE",
      });
      setMensagem("Posto excluído com sucesso!");
      carregarPostos();
    } catch (error) {
      console.error(error);
      setMensagem(error.message || "Erro ao excluir posto.");
    }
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
            <article key={postoItem.id} className="fire-panel relative rounded-3xl p-5">
              {isAdmin && (
                <button
                  className="absolute right-4 top-4 text-slate-400 hover:text-red-600 transition p-2 rounded-xl hover:bg-red-50 cursor-pointer border-0 bg-transparent"
                  onClick={() => excluirPosto(postoItem.id)}
                  title="Excluir posto"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                  </svg>
                </button>
              )}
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
