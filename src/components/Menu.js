import { Link, useNavigate } from "react-router-dom";

export function Menu() {
  const navigate = useNavigate();

  const logado = localStorage.getItem("logado") === "true";
  const tipo = localStorage.getItem("tipo");

  const handleLogout = () => {
    localStorage.removeItem("logado");
    localStorage.removeItem("token");
    localStorage.removeItem("tipo");
    localStorage.removeItem("usuario_nome");
    localStorage.removeItem("usuario_cpf");
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-30 border-b border-fire-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-3 text-decoration-none">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-fire-600 text-lg font-black text-white">
            BB
          </span>
          <div>
            <p className="m-0 text-sm font-black uppercase tracking-wide text-fire-700">
              Bom Bombeiro
            </p>
            <p className="m-0 text-xs font-semibold text-slate-500">
              Controle de postos
            </p>
          </div>
        </Link>

        <div className="flex flex-wrap items-center justify-end gap-1">
          <Link className="nav-link" to="/">Inicio</Link>
          
          {logado ? (
            <>
              {tipo === "ADMIN" && (
                <>
                  <Link className="nav-link" to="/cadastro">Cadastro</Link>
                  <Link className="nav-link" to="/acompanhamento">Acompanhamento</Link>
                </>
              )}
              <Link className="nav-link" to="/dashboard">Dashboard</Link>
              <Link className="nav-link" to="/postos">Postos</Link>
              <button onClick={handleLogout} className="nav-link cursor-pointer border-0 bg-transparent text-left">
                Sair
              </button>
            </>
          ) : (
            <Link className="nav-link" to="/login">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
