import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export function Dashboard() {
    const navigate = useNavigate();
    const [usuario, setUsuario] = useState(null);

    const logout = () => {
        localStorage.removeItem("logado");
        localStorage.removeItem("token");
        localStorage.removeItem("tipo");
        localStorage.removeItem("usuario_nome");
        localStorage.removeItem("usuario_cpf");
        navigate("/");
    };

    useEffect(() => {
        const logado = localStorage.getItem("logado");
        const nome = localStorage.getItem("usuario_nome");
        const cpf = localStorage.getItem("usuario_cpf");

        if (!logado) {
            alert("Você precisa fazer login primeiro");
            navigate("/");
            return;
        }

        setUsuario({ nome: nome || "Operador", cpf: cpf || "CPF não informado" });
    }, [navigate]);

    if (!usuario) {
        return <div className="fire-shell grid min-h-screen place-items-center font-black text-fire-700">Carregando painel...</div>;
    }

    return (
        <div className="fire-shell min-h-screen px-4 py-10">
            <div className="mx-auto max-w-5xl">
                <section className="fire-panel rounded-3xl p-8">
                    <span className="inline-flex rounded-full bg-fire-100 px-3 py-1 text-xs font-black uppercase text-fire-700">
                        Dashboard
                    </span>
                    <h1 className="mt-4 text-4xl font-black text-rescue-ink">
                        Bem-vindo, {usuario.nome}.
                    </h1>
                    <p className="mt-2 font-semibold text-slate-600">CPF: {usuario.cpf}</p>

                    <div className="mt-8 grid gap-4 md:grid-cols-3">
                        <div className="rounded-2xl bg-white p-5 shadow-sm">
                            <p className="text-sm font-black uppercase text-slate-500">Sessão</p>
                            <strong className="text-2xl text-fire-700">Ativa</strong>
                        </div>
                        <div className="rounded-2xl bg-white p-5 shadow-sm">
                            <p className="text-sm font-black uppercase text-slate-500">Próximo passo</p>
                            <strong className="text-2xl text-fire-700">Postos</strong>
                        </div>
                        <div className="rounded-2xl bg-white p-5 shadow-sm">
                            <p className="text-sm font-black uppercase text-slate-500">Equipe</p>
                            <strong className="text-2xl text-fire-700">Pronta</strong>
                        </div>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                        <button className="fire-button" onClick={() => navigate("/postos")}>Ir para postos</button>
                        <button className="fire-button gold-button" onClick={logout}>Sair</button>
                    </div>
                </section>
            </div>
        </div>
    );
}
