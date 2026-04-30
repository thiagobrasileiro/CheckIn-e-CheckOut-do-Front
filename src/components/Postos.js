import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function Postos() {
  const [postos, setPostos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setPostos([
      { id: 1, nome: "Posto 1" },
      { id: 2, nome: "Posto 2" },
      { id: 3, nome: "Posto 3" },
      { id: 4, nome: "Posto 4" },
      { id: 5, nome: "Posto 5" },
      { id: 6, nome: "Posto 6" },
      { id: 7, nome: "Posto 7" },
      { id: 8, nome: "Posto 8" },
      { id: 9, nome: "Posto 9" },
      { id: 10, nome: "Posto 10" },
      { id: 11, nome: "Posto 11" },
      { id: 12, nome: "Posto 12" },
      { id: 13, nome: "Posto 13" },
      { id: 14, nome: "Posto 14" },
      { id: 15, nome: "Posto 15" },
      { id: 16, nome: "Posto 16" },
      { id: 17, nome: "Posto 17" },
      { id: 18, nome: "Posto 18" },
      { id: 19, nome: "Posto 19" },
      { id: 20, nome: "Posto 20" },
      { id: 21, nome: "Posto 21" },
    ]);
  }, []);

  function irParaCheckin(posto) {
    localStorage.setItem("postoSelecionado", posto.id);
    navigate("/checkin");
  }

  function irParaCheckout(posto) {
    localStorage.setItem("postoSelecionado", posto.id);
    navigate("/checkout");
  }

  return (
    <div>
      <h2>Postos</h2>

      {postos.map((posto) => (
        <div
          key={posto.id}
          style={{ border: "1px solid black", margin: 10, padding: 10 }}
        >
          <h3>{posto.nome}</h3>

          <button onClick={() => irParaCheckin(posto)}>
            Check-in
          </button>

          <button onClick={() => irParaCheckout(posto)}>
            Check-out
          </button>
        </div>
      ))}
    </div>
  );
}

export default Postos;