import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Login} from "./components/Login";
import { Dashboard } from "./components/Dashboard";
import { Menu } from "./components/Menu";
import { Home } from "./components/Home";
import { Inicio } from "./components/Inicio";
import {Cadastro} from "./components/Cadastro";
import { Postos } from "./components/Postos";
import { Checkin } from "./components/Checkin";
import {Checkout} from "./components/CheckOut";
import { Acompanhamento } from "./components/Acompanhamento";



function App() {
  return (
    <BrowserRouter>
    <Menu/>
    <Routes>
    <Route path='/' element={<Inicio/>} />
    <Route path='/cadastro' element={<Cadastro/>} />
    <Route path='/login' element={<Login/>} />
    <Route path='/home' element={<Home/>} />
    <Route path='/dashboard' element={<Dashboard/>} />
    <Route path='/acompanhamento' element={<Acompanhamento/>} />
    <Route path='/postos' element={<Postos/>} />
    <Route path="/checkin" element={<Checkin/>} />
    <Route path="/checkout" element={<Checkout />} />
    </Routes>
    </BrowserRouter>
  );
}

export default App;
