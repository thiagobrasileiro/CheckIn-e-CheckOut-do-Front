import {Link}from 'react-router-dom'
export function Menu(){
return(
<nav>
    <Link to="/">Inicio</Link>
    <Link to="/cadastro">Cadastro</Link>
    <Link to="/login">Login</Link>
    <Link to="/dashboard">Dashboard</Link>
    <Link to="/postos" >Postos</Link>
</nav>
)
}