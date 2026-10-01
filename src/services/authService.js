// MOCK temporário. Na integração, o corpo destas funções vira chamada à API
// (POST /auth/register e POST /auth/login) e este arquivo deixa de guardar senha.
const USERS_KEY = 'softskills-mock-users';

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) ?? [];
  } catch {
    return [];
  }
}

export async function register({ name, email, password }) {
  const users = readUsers();
  if (users.some((u) => u.email === email.toLowerCase())) {
    throw new Error('Este e-mail já está cadastrado.');
  }
  const user = { id: Date.now(), name, email: email.toLowerCase(), password };
  localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]));
  return { id: user.id, name: user.name, email: user.email };
}

export async function login({ email, password }) {
  const user = readUsers().find(
    (u) => u.email === email.toLowerCase() && u.password === password
  );
  if (!user) throw new Error('E-mail ou senha incorretos.');
  return {
    token: `mock-token-${user.id}`,
    user: { id: user.id, name: user.name, email: user.email },
  };
}