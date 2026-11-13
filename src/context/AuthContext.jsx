import { useEffect, useState } from 'react';
import { api, clearToken, getToken, storeToken, apiErrorMessage } from '../services/api';
import { AuthContext } from '../hooks/useAuth';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(getToken()));
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let cancelled = false;
    async function restore() {
      if (!getToken()) return;
      try {
        const { data } = await api.get('/users/me');
        if (!cancelled) { setUser(data); setError(''); }
      } catch (failure) {
        if (!cancelled) setError(apiErrorMessage(failure));
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    function expired() { setUser(null); setLoading(false); }
    window.addEventListener('softskills-auth-expired', expired);
    restore();
    return () => { cancelled = true; window.removeEventListener('softskills-auth-expired', expired); };
  }, [retry]);

  async function login(email, password, remember = false) {
    const { data } = await api.post('/auth/login', { email, password });
    storeToken(data.access_token, remember);
    try {
      const response = await api.get('/users/me');
      setUser(response.data);
      setError('');
    } catch (failure) {
      clearToken();
      throw failure;
    }
  }

  function logout() {
    clearToken();
    setUser(null);
    setError('');
  }

  function retryAuth() { setLoading(true); setRetry((value) => value + 1); }

  return <AuthContext.Provider value={{ user, loading, error, login, logout, retryAuth }}>
    {children}
  </AuthContext.Provider>;
}
