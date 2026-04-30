import { useEffect, useState } from 'react';

export function Cadastro() {
    const [nome, setNome] = useState("");
    const [senha, setSenha] = useState("");

    const [usuarioSalvo, setUsuarioSalvo] = useState(null);
    const [erro, setErro] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "usuario") {
            setNome(value);
        } else if (name === "senha") {
            setSenha(value);
        }
    };

    const salvarUsuario = () => {
        if (!nome || !senha) {
            setErro("Preencha usuário e senha");
            return;
        }

        const usuario = {
            nome,
            senha
        };

        localStorage.setItem('usuario_cadastrado', JSON.stringify(usuario));
        setUsuarioSalvo(usuario);
        setErro("");

        alert("Usuário salvo com sucesso");
    };

    const removerUsuario = () => {
        localStorage.removeItem('usuario_cadastrado');
        setUsuarioSalvo(null);

        alert("Usuário removido");
    };

    useEffect(() => {
        const dadosSalvos = localStorage.getItem('usuario_cadastrado');

        if (dadosSalvos) {
            const usuario = JSON.parse(dadosSalvos);
            setUsuarioSalvo(usuario);
        }
    }, []);

    return (
        <div>
            <input
                type='text' 
                name='usuario'
                placeholder='Digite seu usuario'
                value={nome}
                onChange={handleChange}
            />

            <input
                type='password'
                name='senha'
                placeholder='Digite sua senha'
                value={senha}
                onChange={handleChange}
            />

            <br />

            {erro && <p>{erro}</p>}

            <div>
                <button onClick={salvarUsuario}>Salvar</button>
                <button onClick={removerUsuario}>Limpar</button>

            </div>
        </div>
    );
}