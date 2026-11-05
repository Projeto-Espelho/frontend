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

export async function register(data) {
  if (useMockAuth) return mockRegister(data);
  const { data: user } = await api.post('/auth/register', data);
  return user;
}

export async function login(credentials) {
  if (useMockAuth) return mockLogin(credentials);
  const { data: session } = await api.post('/auth/login', credentials);
  return session;
}