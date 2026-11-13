// The mock remains available while the API is not configured.
import { api } from './api';

const USERS_KEY = 'softskills-mock-users';
export const useMockAuth = import.meta.env.VITE_MOCK_AUTH !== 'false';

export const DEMO_CREDENTIALS = {
  name: 'Usuário Demo',
  email: 'demo@softskills.com',
  password: '12345678',
};

export function isDemoCredentials({ email, password }) {
  return (
    email.trim().toLowerCase() === DEMO_CREDENTIALS.email &&
    password === DEMO_CREDENTIALS.password
  );
}

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) ?? [];
  } catch {
    return [];
  }
}

async function mockRegister({ name, email, password }) {
  const users = readUsers();
  if (users.some((u) => u.email === email.toLowerCase())) {
    throw new Error('Este e-mail já está cadastrado.');
  }
  const user = { id: Date.now(), name, email: email.toLowerCase(), password };
  localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]));
  return { id: user.id, name: user.name, email: user.email };
}

async function mockLogin({ email, password }) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = isDemoCredentials({ email, password })
    ? { id: 'demo', name: DEMO_CREDENTIALS.name, email: DEMO_CREDENTIALS.email }
    : readUsers().find(
        (candidate) => candidate.email === normalizedEmail && candidate.password === password
      );

  if (!user) throw new Error('E-mail ou senha incorretos.');
  return {
    token: `mock-token-${user.id}`,
    user: { id: user.id, name: user.name, email: user.email },
  };
}

export async function getCurrentUser() {
  if (useMockAuth) {
    const session = JSON.parse(localStorage.getItem('softskills-session') || 'null');
    return session?.user || DEMO_CREDENTIALS;
  }
  const { data } = await api.get('/users/me');
  return data;
}

export async function register(data) {
  if (useMockAuth) return mockRegister(data);
  
  try {
    const { data: user } = await api.post('/auth/register', data);
    return user;
  } catch (error) {
    const message = error.response?.data?.detail || 'Erro ao realizar cadastro.';
    throw new Error(message, { cause: error });
  }
}

export async function login(credentials) {
  if (useMockAuth) return mockLogin(credentials);

  try {
    const { data: responseData } = await api.post('/auth/login', credentials);
    const token = responseData.access_token || responseData.token;

    // Se a API não retornar o perfil completo no login, busca em /users/me usando o token gerado
    let user = responseData.user;
    if (!user) {
      try {
        const { data: userData } = await api.get('/users/me', {
          headers: { Authorization: `Bearer ${token}` },
        });
        user = userData;
      } catch {
        user = { email: credentials.email, name: credentials.email.split('@')[0] };
      }
    }

    return { token, user };
  } catch (error) {
    const message = error.response?.data?.detail || 'E-mail ou senha incorretos.';
    throw new Error(message, { cause: error });
  }
}

export function logout() {
  localStorage.removeItem('softskills-session');
}