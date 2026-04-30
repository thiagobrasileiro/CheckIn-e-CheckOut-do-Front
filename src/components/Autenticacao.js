import { Navigate } from "react-router-dom";

export function Autenticacao(){
    const logado = localStorage.getItem("logado");

if (!logado) {
    return <Navigate to="/" />
}};