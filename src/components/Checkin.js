import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function Checkin() {
  const navigate = useNavigate();

  const [postoId, setPostoId] = useState(null);
  const [arquivo, setArquivo] = useState(null);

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

  function handleCheckin() {
    if (!arquivo) {
      alert("Envie um arquivo!");
      return;
    }

    const reader = new FileReader();

    reader.onload = function () {
      const registros = JSON.parse(localStorage.getItem("registros")) || [];

      const ativo = registros.find(
        (r) => r.userId === userId && r.checkout === null
      );

      if (ativo) {
        alert("Você já fez check-in!");
        return;
      }

      registros.push({
        userId,
        postoId,
        checkin: new Date().toISOString(),
        checkout: null,
        arquivoCheckin: reader.result
      });

      localStorage.setItem("registros", JSON.stringify(registros));

      alert("Check-in realizado!");
      navigate("/");
    };

    reader.readAsDataURL(arquivo);
  }

  return React.createElement(
    "div",
    null,
    React.createElement("h2", null, "Check-in - Posto " + postoId),

    React.createElement("input", {
      type: "file",
      onChange: (e) => setArquivo(e.target.files[0])
    }),

    React.createElement("br"),
    React.createElement("br"),

    React.createElement(
      "button",
      { onClick: handleCheckin },
      "Confirmar Check-in"
    )
  );
}

export default Checkin;