import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../services/api";

export function Login() {
  const [cpf, setCpf] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleLogin(event) {
    event.preventDefault();

    setLoading(true);
    setMensagem("");

    const cpfLimpo = cpf.replace(/\D/g, "");

    try {
      const data = await apiFetch("/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cpf: cpfLimpo,
          senha,
        }),
      });

      localStorage.setItem("token", data.token);
      localStorage.setItem("tipo", data.tipo);
      localStorage.setItem("logado", "true");
      localStorage.setItem("usuario_nome", data.nome || "Operador");
      localStorage.setItem("usuario_cpf", cpfLimpo);

      setMensagem("Login realizado com sucesso!");
      navigate("/postos");
    } catch (error) {
      console.error(error);
      if (error.message.includes("Failed to fetch")) {
        setMensagem("Servidor indisponível. Verifique se o backend está rodando.");
      } else {
        setMensagem("CPF ou senha inválidos.");
      }
    }

    setLoading(false);
  }

  return (
    <div className="fire-shell grid min-h-screen place-items-center px-4 py-10">
      <form onSubmit={handleLogin} className="fire-panel w-full max-w-md rounded-3xl p-8">
        <span className="inline-flex rounded-full bg-fire-100 px-3 py-1 text-xs font-black uppercase text-fire-700">
          Acesso operacional
        </span>
        <h1 className="mb-2 mt-4 text-3xl font-black text-rescue-ink">Login Guarda-Vidas</h1>
        <p className="mb-6 text-sm font-medium text-slate-600">
          Entre com CPF e senha. No primeiro acesso, a senha são os 6 primeiros números do CPF.
        </p>

        <div className="mb-4">
          <label className="mb-2 block text-sm font-black text-slate-700">CPF</label>
          <input
            type="text"
            inputMode="numeric"
            maxLength="11"
            placeholder="Digite seu CPF"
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
        </div>

        <button type="submit" disabled={loading} className="fire-button w-full">
          {loading ? "Entrando..." : "Entrar"}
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
