import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setMessage('Entrada simulada. A autenticação será conectada ao backend depois.');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="flex justify-center px-6 py-12 md:py-20">
        <section className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-2xl">◈</div>
            <h1 className="text-2xl font-bold text-gray-900">Bem-vindo de volta</h1>
            <p className="mt-2 text-sm text-gray-500">Entre para continuar seu desenvolvimento.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">E-mail</label>
              <input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="voce@email.com" required className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-purple-600 focus:ring-2 focus:ring-purple-100" />
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between"><label htmlFor="password" className="block text-sm font-medium text-gray-700">Senha</label><button type="button" onClick={() => setMessage('A recuperação de senha será conectada ao backend depois.')} className="text-xs font-medium text-purple-700">Esqueci minha senha</button></div>
              <input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Digite sua senha" required minLength={6} className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-purple-600 focus:ring-2 focus:ring-purple-100" />
            </div>
            <label className="flex items-center gap-2 text-sm text-gray-600"><input type="checkbox" className="h-4 w-4 accent-purple-700" /> Lembrar de mim</label>
            {message && <p role="status" className="rounded-lg bg-purple-50 p-3 text-sm text-purple-800">{message}</p>}
            <button type="submit" className="w-full rounded-lg bg-purple-700 px-4 py-3 font-medium text-white transition hover:bg-purple-800">Entrar</button>
          </form>

          <div className="mt-7 border-t border-gray-100 pt-6 text-center"><p className="text-sm text-gray-500">Ainda não tem uma conta?</p><button onClick={() => navigate('/')} className="mt-2 text-sm font-medium text-purple-700">Começar avaliação gratuitamente</button></div>
          <Link to="/" className="mt-6 block text-center text-sm text-gray-500 hover:text-gray-900">← Voltar para o início</Link>
        </section>
      </main>
    </div>
  );
}