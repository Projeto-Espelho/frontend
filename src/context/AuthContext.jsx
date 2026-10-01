import { useState } from 'react';
import * as authService from '../services/authService';
import { AuthContext } from './contextStore';

const SESSION_KEY = 'softskills-session';

function loadSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(loadSession);

  async function login(credentials) {
    const result = await authService.login(credentials);
    localStorage.setItem(SESSION_KEY, JSON.stringify(result));
    setSession(result);
  }

  async function register(data) {
    await authService.register(data);
    return login({ email: data.email, password: data.password });
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    setSession(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user: session?.user ?? null,
        token: session?.token ?? null,
        isAuthenticated: Boolean(session?.token),
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}