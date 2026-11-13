import axios from 'axios';

const TOKEN_KEY = 'softskills-access-token';

export function getToken() {
  return sessionStorage.getItem(TOKEN_KEY) || localStorage.getItem(TOKEN_KEY);
}

export function clearToken() {
  sessionStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(TOKEN_KEY);
}

export function storeToken(token, remember) {
  clearToken();
  (remember ? localStorage : sessionStorage).setItem(TOKEN_KEY, token);
}

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use((response) => response, (error) => {
  if (error.response?.status === 401 && !error.config?.url?.startsWith('/auth/')) {
    clearToken();
    window.dispatchEvent(new Event('softskills-auth-expired'));
  }
  return Promise.reject(error);
});

export function apiErrorMessage(error) {
  if (!error.response) return 'Não foi possível conectar à API. Verifique sua conexão e tente novamente.';
  const detail = error.response.data?.detail;
  const messages = {
    'Invalid email or password': 'E-mail ou senha incorretos.',
    'Email already registered': 'Este e-mail já está cadastrado.',
    'No published assessment available': 'Nenhuma avaliação está disponível no momento.',
    'All required questions must be answered': 'Responda todas as perguntas obrigatórias.',
    'Assessment session is not in progress': 'Esta avaliação já foi encerrada.',
  };
  if (messages[detail]) return messages[detail];
  if (error.response.status === 401) return 'Sua sessão expirou. Entre novamente.';
  if (typeof detail === 'string') return messages[detail] || 'Não foi possível concluir esta ação. Tente novamente.';
  return 'Confira os dados informados e tente novamente.';
}
