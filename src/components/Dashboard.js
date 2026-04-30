import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export function Dashboard() {
    const navigate = useNavigate();
    const [usuario, setUsuario] = useState(null);

    const logout = () => {
        localStorage.removeItem("logado"); // remove sessão
        alert("Você saiu!");
        navigate("/");
    };

    useEffect(() => {
        const logado = localStorage.getItem("logado");
        const dadosSalvos = localStorage.getItem("usuario_cadastrado");

        //  Proteção de rota
        if (!logado || !dadosSalvos) {
            alert("Você precisa fazer login primeiro");
            navigate("/");
            return;
        }

        //  Lembrar usuário (carrega do localStorage)
        const usuario = JSON.parse(dadosSalvos);
        setUsuario(usuario);
    }, [navigate]);

    if (!usuario) {
        return <h1>Carregando usuário...</h1>;
    }

    return (
        <div>
            <h1>Seja bem-vindo(a), {usuario.nome}</h1>
            <button onClick={logout}>Logout</button>
        </div>
    );
}