import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Função para ler a sessão do localStorage
function readSession() {
  try {
    return JSON.parse(localStorage.getItem('softskills-session') ?? 'null');
  } catch {
    return null; // Sessão corrompida
  }
}

// Interceptor de Requisição: Anexa o JWT Bearer Token
api.interceptors.request.use((config) => {
  const session = readSession();
  if (session?.token) {
    config.headers.Authorization = `Bearer ${session.token}`;
  }
  return config;
});

// Interceptor de Resposta: Trata token expirado/inválido (401 Unauthorized)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('softskills-session');
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);