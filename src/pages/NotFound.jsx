import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="max-w-3xl mx-auto px-8 py-16 pb-24 text-center">
        <p className="text-5xl font-bold text-purple-700">404</p>
        <h1 className="mt-4 text-xl font-bold text-gray-900">Página não encontrada</h1>
        <p className="mt-2 text-sm text-gray-500">
          O endereço que você abriu não existe ou foi movido.
        </p>
        <Link
          to="/"
          className="mt-8 inline-block rounded-xl bg-purple-800 px-6 py-3 font-medium text-white hover:bg-purple-900"
        >
          Voltar para o início
        </Link>
      </main>
    </div>
  );
}