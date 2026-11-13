import Header from '../components/layout/Header';
import CompetencyCard from '../components/home/CompetencyCard';
import { Link, useNavigate } from 'react-router-dom';

import { COMPETENCIES } from '../data/competencies';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <Header compact />

      <main className="w-full max-w-md mx-auto px-5 py-8 pb-24">
        <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-4">
          Desenvolva suas <span className="text-purple-800">soft skills.</span>
          <br />
          Transforme seu futuro.
        </h1>

        <p className="text-gray-600 mb-6">
          Avalie suas competências, receba recomendações personalizadas e
          evolua com atividades práticas e desafiadoras.
        </p>

        <button
          onClick={() => navigate('/avaliacao')}
          className="w-full bg-purple-800 hover:bg-purple-900 text-white font-medium py-4 rounded-xl transition"
        >
          Iniciar avaliação →
        </button>

        <p className="text-sm text-gray-500 mt-4 text-center">
          Já tem conta? <Link to="/entrar" className="text-purple-800 font-medium">Entrar</Link>
        </p>

        <section className="mt-12">
          <h2 className="text-sm font-medium text-gray-500 mb-4">
            As nove competências avaliadas
          </h2>
          <div className="space-y-3">
            {Object.values(COMPETENCIES).map((c) => (
              <CompetencyCard key={c.title} {...c} bgColor="bg-purple-50" />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}