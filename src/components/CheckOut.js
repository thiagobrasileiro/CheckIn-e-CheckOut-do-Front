import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

 export function Checkout() {
  const navigate = useNavigate();

  const [postoId, setPostoId] = useState(null);
  const [foto, setFoto] = useState(null);
  const [relatorio, setRelatorio] = useState("");

  const userId = 1;

  useEffect(() => {
    const postoSalvo = localStorage.getItem("postoSelecionado");

    if (!postoSalvo) {
      alert("Nenhum posto selecionado!");
      navigate("/");
      return;
    }

    setPostoId(postoSalvo);
  }, []);

  function handleCheckout() {
    if (!foto || relatorio.trim() === "") {
      alert("Envie foto e relatório!");
      return;
    }

    const reader = new FileReader();

    reader.onload = function () {
      const registros = JSON.parse(localStorage.getItem("registros")) || [];

      const registro = registros.find(
        (r) => r.userId === userId && r.checkout === null
      );

      if (!registro) {
        alert("Nenhum check-in encontrado!");
        return;
      }

      registro.checkout = new Date().toISOString();
      registro.fotoCheckout = reader.result;
      registro.relatorio = relatorio;

      localStorage.setItem("registros", JSON.stringify(registros));

      alert("Check-out realizado!");
      navigate("/");
    };

    reader.readAsDataURL(foto);
  }

  return (
    <div>
      <h2>Check-out - Posto {postoId}</h2>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFoto(e.target.files[0])}
      />

      <br /><br />

      <textarea
        placeholder="Digite o relatório..."
        value={relatorio}
        onChange={(e) => setRelatorio(e.target.value)}
      />

      <br /><br />

      <button onClick={handleCheckout}>
        Finalizar Check-out
      </button>
    </div>
  );
}

export default Checkout;