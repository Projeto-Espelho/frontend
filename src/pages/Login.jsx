import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import { useAuth } from '../hooks/useAuth';
import { api, apiErrorMessage } from '../services/api';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [registering, setRegistering] = useState(false);
  const [name, setName] = useState('');
  const [remember, setRemember] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setMessage('');
    try {
      if (registering) {
        await api.post('/auth/register', { name, email, password });
        setRegistering(false);
      }
      await login(email, password, remember);
      const destination = location.state?.from;
      navigate(typeof destination === 'string' && destination.startsWith('/') && !destination.startsWith('//') ? destination : '/avaliacao', { replace: true });
    } catch (error) {
      setMessage(apiErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="w-full max-w-3xl mx-auto flex justify-center px-8 py-12 md:py-20">
        <section className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-2xl">◈</div>
            <h1 className="text-2xl font-bold text-gray-900">{registering ? 'Crie sua conta' : 'Bem-vindo de volta'}</h1>
            <p className="mt-2 text-sm text-gray-500">Entre para continuar seu desenvolvimento.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {registering && <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-700">Nome</label>
              <input id="name" value={name} onChange={(event) => setName(event.target.value)} required maxLength={120} autoComplete="name" className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm" />
            </div>}
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">E-mail</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="voce@email.com"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={`${inputClass} ${errors.email ? 'border-red-400' : 'border-gray-300'}`}
              />
              {errors.email && (
                <p id="email-error" className="mt-1 text-xs text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between"><label htmlFor="password" className="block text-sm font-medium text-gray-700">Senha</label><button type="button" onClick={() => setMessage('A recuperação de senha será conectada ao backend depois.')} className="text-xs font-medium text-purple-700">Esqueci minha senha</button></div>
              <input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Digite sua senha" required autoComplete={registering ? 'new-password' : 'current-password'} className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-purple-600 focus:ring-2 focus:ring-purple-100" />
            </div>
            <label className="flex items-center gap-2 text-sm text-gray-600"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} className="h-4 w-4 accent-purple-700" /> Lembrar de mim</label>
            {message && <p role="status" className="rounded-lg bg-purple-50 p-3 text-sm text-purple-800">{message}</p>}
            <button type="submit" disabled={submitting} className="w-full rounded-lg bg-purple-700 px-4 py-3 font-medium text-white transition hover:bg-purple-800 disabled:opacity-50">{submitting ? 'Aguarde…' : registering ? 'Criar conta' : 'Entrar'}</button>
          </form>

          <div className="mt-7 border-t border-gray-100 pt-6 text-center"><p className="text-sm text-gray-500">{registering ? 'Já tem uma conta?' : 'Ainda não tem uma conta?'}</p><button disabled={submitting} onClick={() => { setRegistering(!registering); setMessage(''); }} className="mt-2 text-sm font-medium text-purple-700">{registering ? 'Entrar' : 'Criar conta gratuitamente'}</button></div>
          <Link to="/" className="mt-6 block text-center text-sm text-gray-500 hover:text-gray-900">← Voltar para o início</Link>
        </section>
      </main>
    </div>
  );
}