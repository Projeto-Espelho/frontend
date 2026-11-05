import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

function readSession() {
  try {
    return JSON.parse(localStorage.getItem('softskills-session') ?? 'null');
  } catch {
    return null; // sessão corrompida: segue sem token
  }
}

api.interceptors.request.use((config) => {
  const session = readSession();
  if (session?.token) {
    config.headers.Authorization = `Bearer ${session.token}`;
  }
  return config;
});