import { useLocation, useNavigate } from 'react-router-dom';
import CompetencyBar from '../components/results/CompetencyBar';
import { useAssessment } from '../hooks/useAssessment';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import EmptyState from '../components/common/EmptyState';
import PageWrapper from '../components/layout/PageWrapper';
import Header from '../components/layout/Header';
import CompetencyRadar from '../components/results/CompetencyRadar';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';

export default function Results() {
  const navigate = useNavigate();
  const location = useLocation();
  const { getResults, answers, totalQuestions, loading, error } = useAssessment();
  const isDemoMode = new URLSearchParams(location.search).get('demo') === 'happy';

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <PageWrapper>
          <LoadingState message="Carregando resultado..." />
        </PageWrapper>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <PageWrapper>
          <ErrorState
            title="Não foi possível carregar o resultado"
            description="Tente novamente em instantes."
            onRetry={() => window.location.reload()}
          />
        </PageWrapper>
      </div>
    );
  }

  const answeredCount = Object.keys(answers).length;
  const isComplete = totalQuestions > 0 && answeredCount >= totalQuestions;

  if (!isComplete) {
    const inProgress = answeredCount > 0;
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <PageWrapper>
          <EmptyState
            title={inProgress ? 'Avaliação incompleta' : 'Nenhuma avaliação encontrada'}
            description={
              inProgress
                ? `Você respondeu ${answeredCount} de ${totalQuestions} perguntas. Termine para ver seu resultado.`
                : 'Faça a avaliação para visualizar seu resultado.'
            }
            actionLabel={inProgress ? 'Continuar avaliação →' : 'Iniciar avaliação →'}
            onAction={() => navigate('/avaliacao')}
          />
        </PageWrapper>
      </div>
    );
  }

  const { results, focus } = getResults();

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <PageWrapper>
        {isDemoMode && (
          <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
            <p className="font-semibold">Caminho feliz de demonstração</p>
            <p className="mt-1 text-xs text-emerald-700">
              Fluxo simulado para apresentar o resultado completo da avaliação.
            </p>
          </div>
        )}

        <h1 className="text-xl font-bold text-gray-900 mb-1">Seu resultado</h1>
        <p className="text-gray-500 text-sm mb-6">
          Confira seu desempenho em cada competência.
        </p>

        <Card className="px-4 mb-6">
          {results.map((r) => (
            <CompetencyBar key={r.id} {...r} />
          ))}
        </Card>

        <Card className="mb-6">
          <h2 className="font-semibold text-gray-900 mb-2">Mapa de competências</h2>
          <CompetencyRadar results={results} />
        </Card>

        <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 mb-6">
          <span className="text-amber-700 text-sm font-medium">⭐ Foco principal</span>
          <h3 className="font-semibold text-gray-900 mt-1 text-sm">{focus.title}</h3>
          <p className="text-xs text-gray-600 mt-1">
            Esta competência apresenta maior oportunidade de desenvolvimento no momento.
          </p>
        </div>

        <div className="space-y-3">
          <Button
            onClick={() => navigate('/recomendacoes')}
          >
            Ver recomendações →
          </Button>
        </div>
      </PageWrapper>
    </div>
  );
}