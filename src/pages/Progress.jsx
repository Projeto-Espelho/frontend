import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import CompetencyRadar from '../components/results/CompetencyRadar';
import { useAssessment } from '../hooks/useAssessment';
import { COMPETENCIES } from '../data/competencies';
import { loadCompleted, computeStats, WEEKLY_GOAL } from '../utils/completedActivities';

const DIFFICULTY_LABEL = { facil: 'Fácil', ok: 'Na medida', dificil: 'Difícil' };

function formatMinutes(total) {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return h > 0 ? `${h}h ${m}m` : `${m} min`;
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
}

export default function Progress() {
  const navigate = useNavigate();
  const { result, loading, error, retry } = useAssessment();

  const completed = useMemo(() => loadCompleted(), []);
  const stats = useMemo(() => computeStats(completed), [completed]);
  const timeline = useMemo(
    () => [...completed].sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt)),
    [completed]
  );

  const hasResult = Boolean(result);
  // `id` usa o código da competência (mesma chave de COMPETENCIES e do radar).
  const results = hasResult
    ? result.scores.map((score) => ({
        ...COMPETENCIES[score.code],
        id: score.code ?? score.competency_id,
        title: score.name,
        percent: score.normalized_score,
        level: score.level_number,
        levelLabel: score.level,
      }))
    : [];

  const goalPercent = Math.min(100, Math.round((stats.thisWeek / WEEKLY_GOAL) * 100));
  const goalReached = stats.thisWeek >= WEEKLY_GOAL;

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <main className="max-w-3xl mx-auto px-8 py-12 pb-24">
          <LoadingState message="Carregando progresso..." />
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <main className="max-w-3xl mx-auto px-8 py-12 pb-24">
          <ErrorState
            title="Não foi possível carregar o progresso"
            description={error}
            onRetry={retry}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="max-w-3xl mx-auto px-8 py-12 pb-24">
        <h1 className="text-2xl font-bold text-gray-900">Meu progresso</h1>
        <p className="text-gray-500 mt-1">Acompanhe sua evolução nas competências. As atividades concluídas ficam salvas só neste aparelho.</p>

        <section className="mt-7 border border-gray-200 rounded-xl p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Evolução nas competências</h2>
          {!hasResult ? (
            <p className="text-sm text-gray-500">
              Faça a avaliação para ver suas competências aqui.{' '}
              <button
                onClick={() => navigate('/avaliacao')}
                className="font-medium text-purple-700"
              >
                Começar →
              </button>
            </p>
          ) : (
            <>
              <CompetencyRadar results={results} />
              <div className="mt-4 space-y-5">
                {results.map((r) => (
                  <div key={r.id}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-700">
                        {r.title ?? COMPETENCIES[r.id]?.title}
                      </span>
                      <span className="font-medium text-gray-900">
                        {r.levelLabel} · {r.percent}%
                      </span>
                    </div>
                    <div
                      className="h-2 rounded-full bg-gray-100"
                      role="progressbar"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={r.percent}
                      aria-label={r.title}
                    >
                      <div
                        className="h-2 rounded-full bg-purple-600"
                        style={{ width: `${r.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>

        <section className="mt-6 border border-gray-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Meta semanal</h2>
            <span className="text-sm text-gray-600">
              {Math.min(stats.thisWeek, WEEKLY_GOAL)} de {WEEKLY_GOAL} atividades
            </span>
          </div>
          <div
            className="mt-3 h-2 rounded-full bg-gray-100"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={WEEKLY_GOAL}
            aria-valuenow={Math.min(stats.thisWeek, WEEKLY_GOAL)}
            aria-label="Meta semanal"
          >
            <div
              className={`h-2 rounded-full transition-all ${goalReached ? 'bg-green-500' : 'bg-purple-600'}`}
              style={{ width: `${goalPercent}%` }}
            />
          </div>
          {goalReached && (
            <p role="status" className="mt-2 text-sm font-medium text-green-700">
              Meta da semana batida! 🎉
            </p>
          )}
        </section>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
          {[
            [stats.thisWeek, 'Esta semana'],
            [stats.total, 'Total'],
            [formatMinutes(stats.totalMinutes), 'Tempo total'],
            [`${stats.streak} ${stats.streak === 1 ? 'dia' : 'dias'}`, 'Sequência atual'],
          ].map(([value, label]) => (
            <div key={label} className="rounded-lg bg-gray-50 p-4 text-center">
              <b className="text-lg text-gray-900">{value}</b>
              <p className="text-xs text-gray-500 mt-1">{label}</p>
            </div>
          ))}
        </div>

        <section className="mt-8">
          <h2 className="font-semibold text-gray-900 mb-4">Linha do tempo</h2>
          {timeline.length === 0 ? (
            <p className="text-sm text-gray-500">
              Nenhuma atividade concluída ainda. Conclua a primeira para vê-la aqui.
            </p>
          ) : (
            <ol className="space-y-4 border-l-2 border-purple-100 pl-5">
              {timeline.map((item, index) => (
                <li key={`${item.activityId}-${item.completedAt}-${index}`} className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-purple-600"
                  />
                  <p className="text-xs text-gray-500">{formatDate(item.completedAt)}</p>
                  <p className="font-medium text-gray-900">{item.title}</p>
                  <p className="text-xs text-gray-500">
                    {COMPETENCIES[item.competency]?.title ?? item.competency} · ◷ {item.duration} min ·{' '}
                    {DIFFICULTY_LABEL[item.difficulty] ?? item.difficulty}
                  </p>
                  {item.reflection && (
                    <p className="mt-1 text-sm text-gray-600">“{item.reflection}”</p>
                  )}
                </li>
              ))}
            </ol>
          )}
        </section>

        <div className="flex gap-4 mt-8">
          <button onClick={() => navigate('/recomendacoes')} className="text-sm text-purple-700 font-medium">
            Ver novas atividades →
          </button>
          <button onClick={() => navigate('/perfil')} className="text-sm text-purple-700 font-medium">
            Ver meu perfil →
          </button>
        </div>
      </main>
    </div>
  );
}