import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../services/api";
import { agruparRegistrosPorPosto, listarRegistrosLocais } from "../services/registrosPostos";

const endpointsHistorico = [
  "/check/registros",
  "/check/historico",
  "/check/movimentacoes",
];

function normalizarRegistros(data) {
  if (!data) {
    return [];
  }

  if (Array.isArray(data)) {
    return data.map((item) => ({
      id: item.id,
      tipo: item.tipo || item.operacao || item.status || "checkin",
      postoId: item.postoId || item.idPosto || item.posto?.id || item.posto,
      postoNome: item.postoNome || item.nomePosto || item.posto?.posto || item.posto,
      usuario: item.usuario || item.nomeUsuario || item.pessoa?.nome || item.nome || "Operador",
      horario: item.horario || item.dataHora || item.createdAt || item.data || new Date().toISOString(),
      preventoes: item.preventoes,
      queimaduras: item.queimaduras,
      fotoPreview: item.fotoPreview || item.fotoUrl || item.urlFoto || item.foto?.url,
    }));
  }

  if (Array.isArray(data.registros)) {
    return normalizarRegistros(data.registros);
  }

  if (Array.isArray(data.content)) {
    return normalizarRegistros(data.content);
  }

  if (Array.isArray(data.postos)) {
    return data.postos.flatMap((posto) => {
      const checkins = posto.checkins || posto.checkIns || [];
      const checkouts = posto.checkouts || posto.checkOuts || [];

      return [
        ...checkins.map((item) => ({
          ...item,
          tipo: "checkin",
          postoId: posto.id || posto.postoId,
          postoNome: posto.posto || posto.nome || posto.postoNome,
        })),
        ...checkouts.map((item) => ({
          ...item,
          tipo: "checkout",
          postoId: posto.id || posto.postoId,
          postoNome: posto.posto || posto.nome || posto.postoNome,
        })),
      ];
    });
  }

  return [];
}

function formatarHorario(horario) {
  if (!horario) {
    return "Sem horário";
  }

  return new Date(horario).toLocaleString("pt-BR");
}

function ultimoItem(lista) {
  return [...lista].sort((a, b) => new Date(b.horario) - new Date(a.horario))[0];
}

export function Acompanhamento() {
  const navigate = useNavigate();
  const [registros, setRegistros] = useState([]);
  const [origem, setOrigem] = useState("local");
  const [mensagem, setMensagem] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const logado = localStorage.getItem("logado") === "true";
    const tipo = localStorage.getItem("tipo");

    if (!logado) {
      alert("Você precisa fazer login primeiro");
      navigate("/login");
      return;
    }

    if (tipo !== "ADMIN") {
      alert("Acesso restrito. Apenas administradores podem acessar o acompanhamento.");
      navigate("/postos");
      return;
    }

    carregarRegistros();
  }, [navigate]);

  async function carregarRegistros() {
    setLoading(true);
    setMensagem("");

    for (const endpoint of endpointsHistorico) {
      try {
        const data = await apiFetch(endpoint);
        const registrosApi = normalizarRegistros(data);

        if (registrosApi.length > 0) {
          setRegistros(registrosApi);
          setOrigem("backend");
          setLoading(false);
          return;
        }
      } catch (error) {
        console.info(`Endpoint ${endpoint} indisponível para acompanhamento.`);
      }
    }

    const registrosLocais = listarRegistrosLocais();
    setRegistros(registrosLocais);
    setOrigem("local");
    setMensagem(
      registrosLocais.length
        ? "Mostrando registros salvos neste navegador."
        : "Nenhum posto com check-in ou check-out encontrado ainda."
    );
    setLoading(false);
  }

  const postosComMovimento = useMemo(() => {
    const grupos = agruparRegistrosPorPosto(registros);

    return Object.values(grupos).sort(
      (a, b) => new Date(b.ultimoRegistro) - new Date(a.ultimoRegistro)
    );
  }, [registros]);

  return (
    <div className="fire-shell min-h-screen px-4 py-10">
      <main className="mx-auto max-w-6xl">
        <section className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex rounded-full bg-fire-100 px-3 py-1 text-xs font-black uppercase text-fire-700">
              Acompanhamento
            </span>
            <h1 className="mt-3 text-4xl font-black text-rescue-ink">
              Postos com check-in e check-out
            </h1>
            <p className="mt-2 max-w-2xl font-medium text-slate-600">
              Visualize somente os postos que já tiveram movimentação registrada pela equipe.
            </p>
          </div>

          <div className="rounded-2xl bg-fire-700 px-5 py-4 text-white shadow-command">
            <p className="m-0 text-sm font-bold text-fire-100">Postos movimentados</p>
            <strong className="text-3xl">{postosComMovimento.length}</strong>
          </div>
        </section>

        <div className="mb-5 flex flex-wrap items-center gap-3">
          <button className="fire-button" onClick={carregarRegistros} disabled={loading}>
            {loading ? "Atualizando..." : "Atualizar"}
          </button>
          <button className="fire-button gold-button" onClick={() => navigate("/postos")}>
            Voltar aos postos
          </button>
          {origem === "backend" && (
            <span className="rounded-full bg-green-100 px-3 py-2 text-sm font-black text-green-700">
              Dados do backend
            </span>
          )}
        </div>

        {mensagem && <p className="mb-4 font-bold text-fire-700">{mensagem}</p>}

        {loading ? (
          <p className="font-bold text-fire-700">Carregando movimentações...</p>
        ) : postosComMovimento.length === 0 ? (
          <section className="fire-panel rounded-3xl p-8 text-center">
            <h2 className="text-2xl font-black text-rescue-ink">Sem movimentações</h2>
            <p className="mt-2 font-medium text-slate-600">
              Assim que um check-in ou check-out for feito, o posto aparecerá aqui.
            </p>
          </section>
        ) : (
          <section className="grid gap-4">
            {postosComMovimento.map((posto) => {
              const ultimoCheckin = ultimoItem(posto.checkins);
              const ultimoCheckout = ultimoItem(posto.checkouts);
              const ultimaMovimentacao = ultimoItem([...posto.checkins, ...posto.checkouts]);
              const fotoPreview =
                ultimaMovimentacao?.fotoPreview ||
                ultimoCheckout?.fotoPreview ||
                ultimoCheckin?.fotoPreview;
              const status =
                posto.checkins.length > 0 && posto.checkouts.length > 0
                  ? "Completo"
                  : posto.checkins.length > 0
                    ? "Em andamento"
                    : "Finalizado";

              return (
                <article key={posto.postoId} className="fire-panel rounded-3xl p-4">
                  <div className="grid gap-4 md:grid-cols-[170px_1fr] md:items-start">
                    <div className="h-32 overflow-hidden rounded-2xl border border-fire-100 bg-white">
                      {fotoPreview ? (
                        <img
                          src={fotoPreview}
                          alt={`Foto do ${posto.postoNome}`}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="grid h-full place-items-center px-4 text-center text-sm font-black text-slate-400">
                          Sem foto
                        </div>
                      )}
                    </div>

                    <div>
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div>
                          <span className="inline-flex rounded-full bg-rescue-gold px-3 py-1 text-xs font-black uppercase text-fire-900">
                            {status}
                          </span>
                          <h2 className="mt-3 text-2xl font-black text-rescue-ink">
                            {posto.postoNome}
                          </h2>
                          <p className="mt-1 text-sm font-bold text-slate-500">
                            Última movimentação: {formatarHorario(posto.ultimoRegistro)}
                          </p>
                        </div>

                        <div className="grid w-full grid-cols-2 gap-2 text-center sm:w-32">
                          <div className="rounded-xl bg-white px-3 py-2 shadow-sm">
                            <p className="m-0 text-xs font-black uppercase text-slate-500">In</p>
                            <strong className="text-lg text-fire-700">{posto.checkins.length}</strong>
                          </div>
                          <div className="rounded-xl bg-white px-3 py-2 shadow-sm">
                            <p className="m-0 text-xs font-black uppercase text-slate-500">Out</p>
                            <strong className="text-lg text-fire-700">{posto.checkouts.length}</strong>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 grid gap-3 md:grid-cols-2">
                        <div className="rounded-xl border border-fire-100 bg-white px-3 py-2">
                          <p className="m-0 text-xs font-black uppercase text-slate-500">
                            Último check-in
                          </p>
                          {ultimoCheckin ? (
                            <p className="m-0 mt-1 text-sm font-semibold text-slate-600">
                              <strong className="text-rescue-ink">
                                {ultimoCheckin.usuario || "Operador"}
                              </strong>
                              <span className="block">
                                {formatarHorario(ultimoCheckin.horario)}
                              </span>
                            </p>
                          ) : (
                            <p className="m-0 mt-1 text-sm font-semibold text-slate-500">
                              Ainda não registrado.
                            </p>
                          )}
                        </div>

                        <div className="rounded-xl border border-fire-100 bg-white px-3 py-2">
                          <p className="m-0 text-xs font-black uppercase text-slate-500">
                            Último check-out
                          </p>
                          {ultimoCheckout ? (
                            <p className="m-0 mt-1 text-sm font-semibold text-slate-600">
                              <strong className="text-rescue-ink">
                                {ultimoCheckout.usuario || "Operador"}
                              </strong>
                              <span className="block">
                                {formatarHorario(ultimoCheckout.horario)}
                              </span>
                            </p>
                          ) : (
                            <p className="m-0 mt-1 text-sm font-semibold text-slate-500">
                              Ainda não registrado.
                            </p>
                          )}
                        </div>
                      </div>

                      {ultimoCheckout && (
                        <p className="m-0 mt-2 text-sm font-bold text-slate-500">
                          Prevenções: {ultimoCheckout.preventoes ?? 0} | Queimaduras:{" "}
                          {ultimoCheckout.queimaduras ?? 0}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </main>
    </div>
  );
}

export default Acompanhamento;
