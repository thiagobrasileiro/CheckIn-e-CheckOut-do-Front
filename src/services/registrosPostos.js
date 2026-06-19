const STORAGE_KEY = "registros_postos";

export function listarRegistrosLocais() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (error) {
    console.error("Erro ao ler registros locais", error);
    return [];
  }
}

export function salvarRegistroLocal(registro) {
  const registros = listarRegistrosLocais();
  const novoRegistro = {
    id: `${registro.tipo}-${registro.postoId}-${Date.now()}`,
    horario: new Date().toISOString(),
    ...registro,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify([novoRegistro, ...registros]));
  return novoRegistro;
}

export function criarPreviewImagem(file) {
  if (!file || !file.type?.startsWith("image/")) {
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    const reader = new FileReader();

    reader.onload = () => {
      const image = new Image();

      image.onload = () => {
        const maxWidth = 900;
        const scale = Math.min(1, maxWidth / image.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);

        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);

        resolve(canvas.toDataURL("image/jpeg", 0.75));
      };

      image.onerror = () => resolve(null);
      image.src = reader.result;
    };

    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });
}

export function agruparRegistrosPorPosto(registros) {
  return registros.reduce((postos, registro) => {
    const postoId = registro.postoId || registro.posto || "sem-id";
    const postoNome = registro.postoNome || registro.posto || `Posto ${postoId}`;

    if (!postos[postoId]) {
      postos[postoId] = {
        postoId,
        postoNome,
        checkins: [],
        checkouts: [],
        ultimoRegistro: registro.horario,
      };
    }

    if (registro.tipo === "checkout") {
      postos[postoId].checkouts.push(registro);
    } else {
      postos[postoId].checkins.push(registro);
    }

    if (new Date(registro.horario) > new Date(postos[postoId].ultimoRegistro)) {
      postos[postoId].ultimoRegistro = registro.horario;
    }

    return postos;
  }, {});
}
