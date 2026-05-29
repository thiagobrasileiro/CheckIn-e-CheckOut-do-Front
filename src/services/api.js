const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8080";

export function getToken() {
  return localStorage.getItem("token");
}

export function getAuthHeaders() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function apiFetch(path, options = {}) {
  const headers = {
    ...getAuthHeaders(),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const contentType = response.headers.get("content-type");
    let message = "Não foi possível concluir a operação.";

    if (contentType && contentType.includes("application/json")) {
      const data = await response.json();
      message = data.message || data.error || message;
    } else {
      const text = await response.text();
      if (text && !text.includes("<html")) {
        message = text;
      }
    }

    throw new Error(message);
  }

  const contentType = response.headers.get("content-type");
  if (contentType && contentType.includes("application/json")) {
    return response.json();
  }

  return null;
}

export default API_URL;
