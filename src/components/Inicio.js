import { Link } from "react-router-dom";

const checkpoints = [
  {
    title: "Cadastro",
    text: "Crie o acesso da equipe para liberar o uso do sistema.",
  },
  {
    title: "Login",
    text: "Entre com CPF e senha para iniciar a operação.",
  },
  {
    title: "Dashboard",
    text: "Veja o status da sessão e siga para os postos ativos.",
  },
  {
    title: "Postos",
    text: "Cadastre bases, faça check-in e finalize check-out com foto.",
  },
];

export function Inicio() {
  return (
    <div className="fire-shell">
      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <section className="py-8">
          <span className="inline-flex rounded-full bg-fire-100 px-4 py-2 text-sm font-black uppercase text-fire-700">
            Operação integrada
          </span>
          <h1 className="mt-6 max-w-3xl text-5xl font-black leading-tight text-rescue-ink md:text-7xl">
            Checkpoints rápidos para uma equipe pronta.
          </h1>
          <p className="mt-5 max-w-2xl text-lg font-medium text-slate-600">
            Um fluxo simples para cadastrar, autenticar e controlar os postos de atendimento com a identidade visual do Corpo de Bombeiros.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="fire-button" to="/cadastro">Começar cadastro</Link>
            <Link className="fire-button gold-button" to="/login">Entrar agora</Link>
          </div>
        </section>

        <section className="fire-panel rounded-3xl p-6">
          <div className="rounded-2xl bg-fire-700 p-5 text-white">
            <p className="text-sm font-bold uppercase text-fire-100">Central de comando</p>
            <h2 className="mt-2 text-3xl font-black">Bom Bombeiro</h2>
            <p className="mt-2 text-fire-100">Da abertura da sessão até o controle dos postos.</p>
          </div>

          <div className="checkpoint-line mt-6 space-y-4">
            {checkpoints.map((item, index) => (
              <div className="relative flex items-start gap-4 rounded-2xl border border-fire-100 bg-white p-4 shadow-sm" key={item.title}>
                <span className="z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-fire-600 text-sm font-black text-white shadow-lg shadow-fire-100">
                  {index + 1}
                </span>
                <div>
                  <h3 className="m-0 text-lg font-black text-rescue-ink">{item.title}</h3>
                  <p className="m-0 mt-1 text-sm font-medium text-slate-600">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
