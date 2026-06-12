import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../services/api";

export function Cadastro() {
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const logado = localStorage.getItem("logado") === "true";
    const tipo = localStorage.getItem("tipo");

    if (!logado || tipo !== "ADMIN") {
      alert("Acesso restrito. Apenas administradores podem acessar a tela de cadastro.");
      navigate("/");
    }
  }, [navigate]);

  async function handleCadastro(event) {
    event.preventDefault();

    setLoading(true);
    setMensagem("");

    const cpfLimpo = cpf.replace(/\D/g, "");

    if (cpfLimpo.length !== 11) {
      setMensagem("Digite um CPF com 11 números.");
      setLoading(false);
      return;
    }

    if (senha !== cpfLimpo.substring(0, 6)) {
      setMensagem("A senha deve ser os 6 primeiros números do CPF.");
      setLoading(false);
      return;
    }

    try {
      await apiFetch("/pessoas", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome,
          cpf: cpfLimpo,
          senha,
        }),
      });

      setMensagem("Usuário cadastrado com sucesso!");
      navigate("/login");
    } catch (error) {
      console.error(error);
      if (error.message.includes("Failed to fetch")) {
        setMensagem("Servidor indisponível. Verifique se o backend está rodando.");
      } else {
        setMensagem(error.message || "Não foi possível cadastrar. Tente novamente.");
      }
    }

    setLoading(false);
  }

  return (
    <div className="fire-shell grid min-h-screen place-items-center px-4 py-10">
      <form onSubmit={handleCadastro} className="fire-panel w-full max-w-md rounded-3xl p-8">
        <span className="inline-flex rounded-full bg-fire-100 px-3 py-1 text-xs font-black uppercase text-fire-700">
          Novo checkpoint
        </span>
        <h1 className="mb-2 mt-4 text-3xl font-black text-rescue-ink">Cadastro de Usuário</h1>
        <p className="mb-6 text-sm font-medium text-slate-600">
          Informe nome, CPF e uma senha com os 6 primeiros números do CPF.
        </p>

        <div className="mb-4">
          <label className="mb-2 block text-sm font-black text-slate-700">Nome</label>
          <input
            type="text"
            placeholder="Digite seu nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
            className="fire-input"
          />
        </div>

        <div className="mb-4">
          <label className="mb-2 block text-sm font-black text-slate-700">CPF</label>
          <input
            type="text"
            inputMode="numeric"
            maxLength="11"
            placeholder="Digite 11 números"
            value={cpf}
            onChange={(e) => setCpf(e.target.value.replace(/\D/g, ""))}
            required
            className="fire-input"
          />
        </div>

        <div className="mb-6">
          <label className="mb-2 block text-sm font-black text-slate-700">Senha</label>
          <input
            type="password"
            inputMode="numeric"
            maxLength="6"
            placeholder="6 primeiros números do CPF"
            value={senha}
            onChange={(e) => setSenha(e.target.value.replace(/\D/g, ""))}
            required
            className="fire-input"
          />
          <p className="mt-2 text-xs font-bold text-slate-500">
            Exemplo: CPF 12345678900 usa senha 123456.
          </p>
        </div>

        <button type="submit" disabled={loading} className="fire-button w-full">
          {loading ? "Cadastrando..." : "Cadastrar"}
        </button>

        {mensagem && (
          <p className="mt-4 text-center text-sm font-bold text-fire-700">
            {mensagem}
          </p>
        )}
      </form>
    </div>
  );
}
