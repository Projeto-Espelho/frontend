import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import { useAuth } from '../hooks/useAuth';
import { DEMO_CREDENTIALS, isDemoCredentials, useMockAuth } from '../services/authService';
import { useAssessment } from '../hooks/useAssessment';
import { validateLogin } from '../utils/validators';

const inputClass =
  'w-full rounded-lg border px-3 py-3 text-sm outline-none transition focus:border-purple-600 focus:ring-2 focus:ring-purple-100';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const { reset } = useAssessment();

  const [email, setEmail] = useState(useMockAuth ? DEMO_CREDENTIALS.email : '');
  const [password, setPassword] = useState(useMockAuth ? DEMO_CREDENTIALS.password : '');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(false);

  const redirectTo = location.state?.from?.pathname ?? '/';

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError('');

    const validation = validateLogin({ email, password });
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    try {
      setLoading(true);
      await login({ email, password });
      if (isDemoCredentials({ email, password })) reset();
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setSubmitError(err.message || 'Não foi possível entrar. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="w-full max-w-3xl mx-auto flex justify-center px-8 py-12 md:py-20">
        <section className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-2xl">◈</div>
            <h1 className="text-2xl font-bold text-gray-900">Bem-vindo de volta</h1>
            <p className="mt-2 text-sm text-gray-500">Entre para continuar seu desenvolvimento.</p>
          </div>

          <div className="mb-6 rounded-lg bg-purple-50 p-3 text-sm text-purple-900">
            <p className="font-medium">{useMockAuth ? 'Acesso de demonstração' : 'Acesso pela API'}</p>
            <p className="mt-1 text-xs text-purple-700">
              {useMockAuth
                ? 'A conta demo começa sempre com a avaliação zerada.'
                : 'Use as credenciais cadastradas no backend.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
              <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-700">Senha</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Digite sua senha"
                autoComplete="current-password"
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'password-error' : undefined}
                className={`${inputClass} ${errors.password ? 'border-red-400' : 'border-gray-300'}`}
              />
              {errors.password && (
                <p id="password-error" className="mt-1 text-xs text-red-600">{errors.password}</p>
              )}
            </div>

            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input type="checkbox" className="h-4 w-4 accent-purple-700" /> Lembrar de mim
            </label>

            {submitError && (
              <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{submitError}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-purple-700 px-4 py-3 font-medium text-white transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Entrando...' : useMockAuth ? 'Entrar com demo' : 'Entrar'}
            </button>
          </form>

          <div className="mt-7 border-t border-gray-100 pt-6 text-center">
            <p className="text-sm text-gray-500">Ainda não tem uma conta?</p>
            <Link to="/cadastro" className="mt-2 inline-block text-sm font-medium text-purple-700">
              Criar conta gratuitamente
            </Link>
          </div>
          <Link to="/" className="mt-6 block text-center text-sm text-gray-500 hover:text-gray-900">
            ← Voltar para o início
          </Link>
        </section>
      </main>
    </div>
  );
}