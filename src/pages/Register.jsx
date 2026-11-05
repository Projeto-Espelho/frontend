import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import FormField from '../components/common/FormField';
import { useAuth } from "../hooks/useAuth";
import { validateRegister } from '../utils/validators';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const found = validateRegister(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setLoading(true);
    setSubmitError('');
    try {
      await register(form);
      navigate('/');
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="w-full max-w-3xl mx-auto px-8 py-8 pb-24">
        <h1 className="text-xl font-bold text-gray-900 mb-1">Criar conta</h1>
        <p className="text-sm text-gray-500 mb-6">Cadastre-se para começar sua avaliação.</p>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <FormField label="Nome" name="name" value={form.name} onChange={handleChange} error={errors.name} />
          <FormField label="E-mail" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} />
          <FormField label="Senha" name="password" type="password" value={form.password} onChange={handleChange} error={errors.password} />
          <FormField label="Confirmar senha" name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />

          {submitError && <p role="alert" className="text-sm text-red-600">{submitError}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-800 hover:bg-purple-900 disabled:bg-gray-300 text-white font-medium py-4 rounded-xl transition"
          >
            {loading ? 'Criando...' : 'Criar conta'}
          </button>
        </form>

        <p className="text-sm text-gray-500 mt-4 text-center">
          Já tem conta? <Link to="/login" className="text-purple-800 font-medium">Entrar</Link>
        </p>
      </main>
    </div>
  );
}