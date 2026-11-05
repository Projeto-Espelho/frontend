import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import { getActivities } from '../services/activityService';
import { COMPETENCIES } from '../data/competencies';
import { useAssessment } from '../hooks/useAssessment';
import { loadCompleted } from '../utils/completedActivities';

const DIFFICULTY_LABEL = {
  facil: 'Fácil',
  medio: 'Médio',
  dificil: 'Difícil',
};

function competencyTitle(key) {
  return COMPETENCIES[key]?.title ?? key;
}

export default function Recommendations() {
  const navigate = useNavigate();
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const { answers, totalQuestions, completed, getResults } = useAssessment();

  // Foco principal do resultado (só existe com a avaliação completa).
  const isComplete =
    completed && totalQuestions > 0 && Object.keys(answers).length >= totalQuestions;
  const focus = isComplete ? getResults().focus : null;
  const focusKey = focus
    ? focus.id ??
      Object.keys(COMPETENCIES).find((key) => COMPETENCIES[key].title === focus.title) ??
      null
    : null;

  const doneIds = useMemo(
    () => new Set(loadCompleted().map((item) => String(item.activityId))),
    []
  );

  function retry() {
    setError('');
    setLoading(true);
    setReloadKey((key) => key + 1);
  }

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const data = await getActivities();
        if (!cancelled) setActivities(data);
      } catch (err) {
        if (!cancelled) setError(err.message || 'Não foi possível carregar as atividades.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, [reloadKey]);

  // Ordem: atividades do foco principal, depois as demais, e as já concluídas por último.
  const ordered = useMemo(() => {
    const rank = (a) => (doneIds.has(String(a.id)) ? 2 : a.competency === focusKey ? 0 : 1);
    return [...activities].sort((a, b) => rank(a) - rank(b));
  }, [activities, focusKey, doneIds]);

  const next = ordered.find((a) => !doneIds.has(String(a.id)));
  const others = ordered.filter((a) => a !== next);
  const allDone = ordered.length > 0 && !next;

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="max-w-3xl mx-auto px-8 py-12 pb-24">
        <h1 className="text-2xl font-bold text-gray-900">Atividades recomendadas para você</h1>
        <p className="text-gray-500 mt-1 mb-8">
          Selecionamos estas atividades com base no seu resultado.
        </p>

        {loading && <LoadingState message="Carregando atividades..." />}

        {error && (
          <ErrorState
            title="Não foi possível carregar as atividades"
            description={error}
            onRetry={retry}
          />
        )}

        {!loading && !error && activities.length === 0 && (
          <p className="text-sm text-gray-500">Nenhuma atividade disponível no momento.</p>
        )}

        {allDone && (
          <p role="status" className="mb-8 rounded-xl bg-green-50 p-4 text-sm text-green-800">
            Você concluiu todas as atividades disponíveis por enquanto. 🎉
          </p>
        )}

        {next && (
          <section aria-labelledby="next-activity" className="mb-8">
            <h2 id="next-activity" className="text-sm font-medium text-gray-500 mb-3">
              Sua próxima atividade
            </h2>
            <article className="rounded-2xl border-2 border-purple-200 bg-purple-50 p-5">
              <p className="text-xs font-medium text-purple-700">
                {competencyTitle(next.competency)}
              </p>
              <h3 className="mt-1 text-lg font-bold text-gray-900">{next.title}</h3>
              <p className="mt-2 text-sm text-gray-700">{next.reason}</p>
              <p className="mt-3 text-xs text-gray-500">
                ◷ {next.duration} min &nbsp;·&nbsp; {DIFFICULTY_LABEL[next.difficulty] ?? next.difficulty}
              </p>
              <button
                onClick={() => navigate(`/desafio/${next.id}`)}
                className="mt-4 w-full rounded-xl bg-purple-800 py-3 font-medium text-white transition hover:bg-purple-900"
              >
                Começar atividade
              </button>
            </article>
          </section>
        )}

        {others.length > 0 && (
          <section aria-labelledby="other-activities">
            <h2 id="other-activities" className="text-sm font-medium text-gray-500 mb-3">
              Outras atividades
            </h2>
            <div className="space-y-3">
              {others.map((activity) => (
                <article
                  key={activity.id}
                  className="flex items-center gap-4 rounded-xl border border-gray-200 p-4"
                >
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {activity.title}
                      {doneIds.has(String(activity.id)) && (
                        <span className="ml-2 text-xs font-medium text-green-700">✓ Concluída</span>
                      )}
                    </h3>
                    <p className="mt-1 text-sm text-gray-600">{competencyTitle(activity.competency)}</p>
                    <p className="mt-2 text-xs text-gray-500">
                      ◷ {activity.duration} min &nbsp;·&nbsp;{' '}
                      {DIFFICULTY_LABEL[activity.difficulty] ?? activity.difficulty}
                    </p>
                  </div>
                  <button
                    onClick={() => navigate(`/desafio/${activity.id}`)}
                    className="border border-purple-200 text-purple-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-purple-50"
                  >
                    Ver detalhes
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}