import Header from '../components/layout/Header';
import CompetencyCard from '../components/home/CompetencyCard';
import Button from '../components/common/Button';
import PageWrapper from '../components/layout/PageWrapper';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import { Link, useNavigate } from 'react-router-dom';
import { useAssessment } from '../hooks/useAssessment';
import { useMemo, useState } from 'react';
import Card from '../components/common/Card';
import { loadCompleted, computeStats } from '../utils/completedActivities';
import { COMPETENCIES } from '../data/competencies';
import {
  shouldShowActivityReminder,
  dismissActivityReminder,
} from '../utils/activityReminder';

// Os cartões vêm de data/competencies: trocar a lista oficial (T48) não exige mexer aqui.
const competencies = Object.values(COMPETENCIES).map((c) => ({
  icon: c.icon,
  title: c.title,
  description: c.description,
  bgColor: c.iconBg,
}));

export default function Home() {
  const { answers, totalQuestions, completed, reset, getResults, loading, error } = useAssessment();
  const navigate = useNavigate();
  const hasResult = completed && totalQuestions > 0 && Object.keys(answers).length >= totalQuestions;
  const results = hasResult ? getResults().results : [];
  const focus = hasResult ? getResults().focus : null;
  const stats = useMemo(() => computeStats(loadCompleted()), []);
  const [showReminder, setShowReminder] = useState(() =>
    shouldShowActivityReminder(loadCompleted())
  );

  function handleDismissReminder() {
    dismissActivityReminder();
    setShowReminder(false);
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <PageWrapper>
          <LoadingState message="Carregando seu painel..." />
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
            title="Não foi possível carregar seu painel"
            description="Tente novamente em instantes."
            onRetry={() => window.location.reload()}
          />
        </PageWrapper>
      </div>
    );
  }

  function handleStart() {
    if (Object.keys(answers).length >= totalQuestions) reset();
    navigate('/avaliacao');
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <PageWrapper>
        {hasResult ? (
          <>
            <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-2">
              Olá! Este é o seu painel.
            </h1>
            <p className="text-gray-600 mb-6">
              Continue desenvolvendo suas competências no seu ritmo.
            </p>

            {showReminder && (
              <Card className="mb-4 border-purple-100 bg-purple-50">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-purple-800">
                      🌱 Que tal continuar evoluindo?
                    </p>
                    <p className="mt-2 text-sm text-gray-600">
                      Faz alguns dias desde sua última atividade. Reserve alguns
                      minutinhos para praticar uma habilidade nova!
                    </p>
                    <Button className="mt-4" onClick={() => navigate('/recomendacoes')}>
                      Continuar praticando →
                    </Button>
                  </div>
                  <button
                    type="button"
                    onClick={handleDismissReminder}
                    aria-label="Dispensar lembrete"
                    className="text-sm text-gray-500 hover:text-gray-800"
                  >
                    ✕
                  </button>
                </div>
              </Card>
            )}

            <Card className="border-purple-100 bg-purple-50">
              <p className="text-sm font-medium text-purple-700">Seu foco principal</p>
              <h2 className="mt-1 font-bold text-gray-900">{focus.title}</h2>
              <p className="mt-1 text-sm text-gray-600">
                Veja seu resultado completo e acompanhe as próximas recomendações.
              </p>
              <Button className="mt-4" onClick={() => navigate('/resultado')}>
                Ver meu resultado →
              </Button>
            </Card>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="rounded-xl bg-gray-50 p-4">
                <b className="text-lg text-gray-900">{stats.thisWeek}</b>
                <p className="text-xs text-gray-500 mt-1">Atividades esta semana</p>
              </div>
              <div className="rounded-xl bg-gray-50 p-4">
                <b className="text-lg text-gray-900">{stats.streak}</b>
                <p className="text-xs text-gray-500 mt-1">Dias de sequência</p>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <Button variant="secondary" onClick={() => navigate('/recomendacoes')}>
                Ver próxima atividade
              </Button>
              <Button variant="ghost" onClick={() => navigate('/progresso')}>
                Acompanhar meu progresso
              </Button>
            </div>

            <section className="mt-10">
              <h2 className="text-sm font-medium text-gray-500 mb-4">Suas competências</h2>
              <div className="space-y-3">
                {results.map((result) => (
                  <div key={result.id} className="rounded-xl border border-gray-200 p-4">
                    <div className="flex justify-between gap-3 text-sm">
                      <span className="text-gray-700">{result.title ?? COMPETENCIES[result.id]?.title}</span>
                      <span className="font-semibold text-gray-900">{result.percent}%</span>
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-gray-100">
                      <div className="h-2 rounded-full bg-purple-600" style={{ width: `${result.percent}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-4">
              Desenvolva suas <span className="text-purple-800">soft skills.</span>
              <br />
              Transforme seu futuro.
            </h1>

            <p className="text-gray-600 mb-6">
              Avalie suas competências, receba recomendações personalizadas e
              evolua com atividades práticas e desafiadoras.
            </p>

            <Button onClick={handleStart}>Iniciar avaliação →</Button>

            <p className="text-sm text-gray-500 mt-4 text-center">
              Já tem conta? <Link to="/login" className="text-purple-800 font-medium">Entrar</Link>
            </p>
          </>
        )}

        <section className="mt-12">
          <h2 className="text-sm font-medium text-gray-500 mb-4">
            Competências avaliadas
          </h2>
          <div className="space-y-3">
            {competencies.map((c) => (
              <CompetencyCard key={c.title} {...c} />
            ))}
          </div>
        </section>
      </PageWrapper>
    </div>
  );
}