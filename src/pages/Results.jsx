import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import CompetencyBar from '../components/results/CompetencyBar';
import { COMPETENCIES } from '../data/competencies';
import { useAssessment } from '../hooks/useAssessment';

export default function Results() {
  const navigate = useNavigate();
  const { result, reset, loading, error, retry } = useAssessment();

  if (loading || error) return <div className="min-h-screen bg-white"><Header />
    <main className="max-w-md mx-auto px-5 py-8">
      <p role={error ? 'alert' : 'status'}>{loading ? 'Carregando resultado…' : error}</p>
      {!loading && <div className="mt-4 space-x-4"><button onClick={retry} className="text-purple-800">Tentar novamente</button><button onClick={() => { reset(); navigate('/avaliacao'); }} className="text-purple-800">Recomeçar avaliação</button></div>}
    </main>
  </div>;

  if (!result) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <main className="w-full max-w-md mx-auto px-5 py-8">
          <h1 className="text-xl font-bold text-gray-900 mb-2">
            Nenhuma avaliação encontrada
          </h1>
          <p className="text-gray-500 mb-6 text-sm">
            Faça a avaliação para visualizar seu resultado.
          </p>
          <button
            onClick={() => navigate('/avaliacao')}
            className="w-full bg-purple-800 hover:bg-purple-900 text-white font-medium py-4 rounded-xl transition"
          >
            Iniciar avaliação →
          </button>
        </main>
      </div>
    );
  }

  const results = result.scores.map((score) => ({
    ...COMPETENCIES[score.code],
    id: score.competency_id,
    title: score.name,
    percent: score.normalized_score,
    level: score.level_number,
    levelLabel: score.level,
  }));
  const focus = results.find((score) => score.id === result.focus_competency_id);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="w-full max-w-md mx-auto px-5 py-8">
        <h1 className="text-xl font-bold text-gray-900 mb-1">Seu resultado</h1>
        <p className="text-gray-500 text-sm mb-6">
          Confira seu desempenho nas três competências.
        </p>

        <div className="border border-gray-100 rounded-xl px-4 mb-6">
          {results.map((r) => (
            <CompetencyBar key={r.id} {...r} />
          ))}
        </div>

        <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 mb-6">
          <span className="text-amber-600 text-sm font-medium">⭐ Foco principal</span>
          <h3 className="font-semibold text-gray-900 mt-1 text-sm">{focus.title}</h3>
          <p className="text-xs text-gray-600 mt-1">
            Esta competência apresenta maior oportunidade de desenvolvimento no momento.
          </p>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => navigate('/recomendacoes')}
            className="w-full bg-purple-800 hover:bg-purple-900 text-white font-medium py-4 rounded-xl transition"
          >
            Ver recomendações →
          </button>
          <button
            onClick={() => {
              reset();
              navigate('/avaliacao');
            }}
            className="w-full border border-gray-200 text-gray-600 font-medium py-3 rounded-xl transition"
          >
            Refazer
          </button>
        </div>
      </main>
    </div>
  );
}