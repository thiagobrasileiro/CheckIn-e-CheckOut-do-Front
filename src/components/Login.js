import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function Login() {
    const navigate = useNavigate();

    const [chave, setChave] = useState("");
    const [senha, setSenha] = useState("");
    const [erro, setErro] = useState("");

    const fazerLogin = (e) => {
        e.preventDefault();

        const dadosSalvos = localStorage.getItem('usuario_cadastrado');

        if (!dadosSalvos) {
            setErro("Nenhum usuário cadastrado");
            return;
        }

        const usuario = JSON.parse(dadosSalvos);

        // validação
        if (chave === usuario.nome && senha === usuario.senha) {
            localStorage.setItem("logado", "true");
            navigate("/dashboard");
        } else {
            setErro("Usuário ou senha incorretos");
        }
    };

    return (
        <div>
            <input
                type="text"
                placeholder="Digite o seu usuario..."
                value={chave}
                onChange={(e) => setChave(e.target.value)}
            />

            <input
                type="password"
                placeholder="Digite a senha..."
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
            />

            <button onClick={fazerLogin}>Entrar</button>

            {erro && <p>{erro}</p>}
        </div>
    );
}