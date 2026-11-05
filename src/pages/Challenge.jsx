import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Header from '../components/layout/Header';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import { getActivity, getActivities, completeActivity } from '../services/activityService';
import { COMPETENCIES } from '../data/competencies';
import { addCompleted } from '../utils/completedActivities';

const DIFFICULTY_LABEL = { facil: 'Fácil', medio: 'Médio', dificil: 'Difícil' };
const FEEDBACK_OPTIONS = [
  { value: 'facil', label: 'Fácil' },
  { value: 'ok', label: 'Na medida' },
  { value: 'dificil', label: 'Difícil' },
];
const REINFORCEMENT = {
  facil: 'Você tirou de letra! Que tal um desafio diferente na próxima?',
  ok: 'Na medida certa: é assim que a prática vira hábito.',
  dificil: 'Os desafios difíceis são os que mais ensinam. Concluir já foi uma vitória.',
};
const MAX_REFLECTION = 280;
const MIN_REFLECTION = 10;

function draftKey(id) {
  return `softskills-draft-${id}`;
}

function loadDraft(id) {
  try {
    const raw = JSON.parse(localStorage.getItem(draftKey(id)));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveDraft(id, checked) {
  try {
    localStorage.setItem(draftKey(id), JSON.stringify(checked));
  } catch {
    // sem persistência disponível: segue sem salvar
  }
}

function pickNext(all, current, difficulty) {
  const others = all.filter((a) => String(a.id) !== String(current.id));
  const sameCompetency = others.find((a) => a.competency === current.competency);
  const otherCompetency = others.find((a) => a.competency !== current.competency);
  const preferred = difficulty === 'dificil' ? sameCompetency : otherCompetency;
  return preferred ?? others[0] ?? null;
}

function formatTime(totalSeconds) {
  const m = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const s = String(totalSeconds % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function Timer({ minutes }) {
  const total = minutes * 60;
  const [remaining, setRemaining] = useState(total);
  const [running, setRunning] = useState(false);
  const finished = remaining === 0;

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          setRunning(false);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  function reset() {
    setRunning(false);
    setRemaining(total);
  }

  return (
    <section
      aria-label="Temporizador"
      className={`mt-6 rounded-xl border p-5 text-center ${
        finished ? 'border-green-300 bg-green-50' : 'border-gray-200'
      }`}
    >
      <p className="text-xs text-gray-500">Temporizador (opcional)</p>
      <p
        role="timer"
        className="mt-1 text-4xl font-bold tabular-nums text-gray-900"
      >
        {formatTime(remaining)}
      </p>
      {finished && (
        <p role="status" className="mt-1 text-sm font-medium text-green-700">
          Tempo esgotado!
        </p>
      )}
      <div className="mt-4 flex justify-center gap-3">
        {!finished && (
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="rounded-lg bg-purple-700 px-4 py-2 text-sm font-medium text-white hover:bg-purple-800"
          >
            {running ? 'Pausar' : remaining === total ? 'Iniciar' : 'Continuar'}
          </button>
        )}
        <button
          type="button"
          onClick={reset}
          className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-600"
        >
          Reiniciar
        </button>
      </div>
    </section>
  );
}

export default function Challenge() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [checked, setChecked] = useState([]);
  const [saved, setSaved] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [difficulty, setDifficulty] = useState('');
  const [reflection, setReflection] = useState('');
  const [formErrors, setFormErrors] = useState({});
  const [done, setDone] = useState(null);
  const savedTimeout = useRef(null);

  useEffect(() => {
    let cancelled = false;
    // Reset the form while loading a different activity.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    setError('');
    setActivity(null);
    setFinishing(false);
    setSubmitting(false);
    setReflection('');
    setDifficulty('');
    setFormErrors({});
    setDone(null);

    async function load() {
      try {
        const data = await getActivity(id);
        if (cancelled) return;
        setActivity(data);
        setChecked(loadDraft(id));
      } catch (err) {
        if (!cancelled) setError(err.message || 'Não foi possível carregar a atividade.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, [id]);

  useEffect(() => () => clearTimeout(savedTimeout.current), []);

  function toggleStep(index) {
    setSaved(false);
    setChecked((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  }

  function handleSaveDraft() {
    saveDraft(id, checked);
    setSaved(true);
    clearTimeout(savedTimeout.current);
    savedTimeout.current = setTimeout(() => setSaved(false), 2500);
  }

  async function handleSubmitFeedback(event) {
    event.preventDefault();
    const trimmedReflection = reflection.trim();
    const errors = {};
    if (trimmedReflection.length < MIN_REFLECTION) {
      errors.reflection = `Escreva ao menos ${MIN_REFLECTION} caracteres sobre o que você fez.`;
    }
    if (!difficulty) errors.difficulty = 'Escolha como foi a dificuldade.';
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    try {
      setSubmitting(true);
      setError('');
      await completeActivity(id, {
        difficulty,
        reflection: trimmedReflection,
      });
      addCompleted({
        activityId: activity.id,
        title: activity.title,
        competency: activity.competency,
        duration: activity.duration,
        difficulty,
        reflection: trimmedReflection,
      });
      try {
        localStorage.removeItem(draftKey(id));
      } catch {
        // ignora
      }
      let all = [];
      try {
        all = await getActivities();
      } catch {
        // sem sugestão: a tela de reforço funciona sem ela
      }
      setDone({ difficulty, next: pickNext(all, activity, difficulty) });
    } catch (err) {
      setError(err.message || 'Não foi possível concluir a atividade.');
    } finally {
      setSubmitting(false);
    }
  }

  const backButton = (
    <button
      onClick={() => navigate('/recomendacoes')}
      className="text-sm text-gray-500 mb-6"
    >
      ← Voltar
    </button>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <main className="max-w-3xl mx-auto px-8 py-10 pb-24">
          <LoadingState message="Carregando atividade..." />
        </main>
      </div>
    );
  }

  if (!activity) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <main className="max-w-3xl mx-auto px-8 py-10 pb-24">
          {backButton}
          <ErrorState
            title="Não foi possível carregar a atividade"
            description={error || 'Atividade não encontrada.'}
          />
        </main>
      </div>
    );
  }

  const total = activity.steps.length;
  const doneCount = checked.filter((i) => i < total).length;
  const allDone = total > 0 && doneCount === total;

  if (done) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <main className="max-w-3xl mx-auto px-8 py-10 pb-24 text-center">
          <p className="text-4xl" aria-hidden>🎉</p>
          <h1 className="mt-3 text-2xl font-bold text-gray-900">Atividade concluída!</h1>
          <p role="status" className="mt-2 text-sm text-gray-600">
            {REINFORCEMENT[done.difficulty]}
          </p>

          {done.next && (
            <section className="mt-8 rounded-2xl border-2 border-purple-200 bg-purple-50 p-5 text-left">
              <p className="text-xs font-medium text-purple-700">Sugestão para continuar</p>
              <h2 className="mt-1 text-lg font-bold text-gray-900">{done.next.title}</h2>
              <p className="mt-2 text-sm text-gray-700">{done.next.reason}</p>
              <p className="mt-3 text-xs text-gray-500">◷ {done.next.duration} min</p>
              <button
                onClick={() => navigate(`/desafio/${done.next.id}`)}
                className="mt-4 w-full rounded-xl bg-purple-800 py-3 font-medium text-white hover:bg-purple-900"
              >
                Começar próxima atividade
              </button>
            </section>
          )}

          <button
            onClick={() => navigate('/progresso')}
            className="mt-4 w-full rounded-xl border border-gray-200 py-3 text-sm font-medium text-gray-600"
          >
            Ver meu progresso
          </button>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="max-w-3xl mx-auto px-8 py-10 pb-24">
        {backButton}

        <h1 className="text-2xl font-bold text-gray-900">{activity.title}</h1>
        <p className="text-gray-500 mt-1">
          {COMPETENCIES[activity.competency]?.title ?? activity.competency}
        </p>

        <div className="grid grid-cols-2 gap-3 my-7">
          <div className="rounded-lg bg-gray-50 p-3 text-sm">
            <b>◷ {activity.duration} min</b>
            <br />
            <span className="text-gray-500">Tempo</span>
          </div>
          <div className="rounded-lg bg-gray-50 p-3 text-sm">
            <b>★ {DIFFICULTY_LABEL[activity.difficulty] ?? activity.difficulty}</b>
            <br />
            <span className="text-gray-500">Nível</span>
          </div>
        </div>

        <section className="border border-gray-200 rounded-xl p-6">
          <h2 className="font-semibold text-gray-900">Sobre esta atividade</h2>
          <p className="text-sm text-gray-600 mt-3">{activity.description}</p>

          <div className="mt-5 flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-700">Passos</h3>
            <span className="text-xs text-gray-500">
              {doneCount} de {total} passos
            </span>
          </div>

          <div
            className="mt-2 h-2 overflow-hidden rounded-full bg-gray-100"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={doneCount}
            aria-label="Passos concluídos"
          >
            <div
              className="h-full bg-purple-600 transition-all"
              style={{ width: total ? `${(doneCount / total) * 100}%` : '0%' }}
            />
          </div>

          <ul className="mt-4 space-y-3">
            {activity.steps.map((step, index) => {
              const isChecked = checked.includes(index);
              return (
                <li key={index}>
                  <label className="flex cursor-pointer items-start gap-3 text-sm text-gray-700">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleStep(index)}
                      className="mt-0.5 h-4 w-4 accent-purple-700"
                    />
                    <span className={isChecked ? 'text-gray-400 line-through' : ''}>
                      {step}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>

        <Timer key={activity.id} minutes={activity.duration} />

        {error && (
          <p role="alert" className="mt-6 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        {!finishing ? (
          <>
            <div className="mt-8 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleSaveDraft}
                className="border border-gray-200 px-4 py-2 rounded-lg text-sm"
              >
                {saved ? 'Rascunho salvo ✓' : 'Salvar rascunho'}
              </button>
              <button
                type="button"
                onClick={() => setFinishing(true)}
                disabled={!allDone}
                className="bg-purple-700 text-white px-5 py-2 rounded-lg text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50"
              >
                Marcar como concluída
              </button>
            </div>
            {!allDone && (
              <p className="mt-3 text-right text-xs text-gray-500">
                Marque todos os passos para concluir.
              </p>
            )}
          </>
        ) : (
          <form
            onSubmit={handleSubmitFeedback}
            noValidate
            className="mt-8 space-y-6 rounded-xl border border-gray-200 p-6"
          >
            <h2 className="font-semibold text-gray-900">Como foi?</h2>

            <div>
              <label htmlFor="reflection" className="mb-2 block text-sm font-medium text-gray-700">
                Reflexão rápida: o que você fez e o que percebeu?
              </label>
              <textarea
                id="reflection"
                value={reflection}
                onChange={(event) => setReflection(event.target.value.slice(0, MAX_REFLECTION))}
                rows={4}
                aria-invalid={Boolean(formErrors.reflection)}
                aria-describedby={formErrors.reflection ? 'reflection-error' : undefined}
                className={`w-full rounded-lg border px-3 py-3 text-sm outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100 ${
                  formErrors.reflection ? 'border-red-400' : 'border-gray-300'
                }`}
              />
              <div className="mt-1 flex justify-between text-xs">
                <span id="reflection-error" className="text-red-600">{formErrors.reflection}</span>
                <span className="text-gray-500">{reflection.length}/{MAX_REFLECTION}</span>
              </div>
            </div>

            <fieldset>
              <legend className="mb-2 text-sm font-medium text-gray-700">
                Como foi a dificuldade?
              </legend>
              <div role="radiogroup" className="grid grid-cols-3 gap-2">
                {FEEDBACK_OPTIONS.map((option) => (
                  <label
                    key={option.value}
                    className={`cursor-pointer rounded-lg border px-3 py-3 text-center text-sm transition ${
                      difficulty === option.value
                        ? 'border-purple-600 bg-purple-50 font-medium text-purple-800'
                        : 'border-gray-200 text-gray-600'
                    }`}
                  >
                    <input
                      type="radio"
                      name="difficulty"
                      value={option.value}
                      checked={difficulty === option.value}
                      onChange={() => setDifficulty(option.value)}
                      className="sr-only"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
              {formErrors.difficulty && (
                <p className="mt-1 text-xs text-red-600">{formErrors.difficulty}</p>
              )}
            </fieldset>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setFinishing(false)}
                className="border border-gray-200 px-4 py-2 rounded-lg text-sm"
              >
                Voltar
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="bg-purple-700 text-white px-5 py-2 rounded-lg text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting ? 'Concluindo...' : 'Concluir atividade'}
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}