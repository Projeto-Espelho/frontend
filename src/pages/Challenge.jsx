import { learningRequest } from '../services/learningService';
import LearningExperience from '../components/activities/LearningExperience';
import { useCallback, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Header from '../components/layout/Header';
import PageWrapper from '../components/layout/PageWrapper';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import ActivityStepRenderer from '../components/activities/ActivityStepRenderer';
import { getAttempt, submitStep, completeActivity, abandonActivity } from '../services/activityService';
import { apiErrorMessage, getToken } from '../services/api';
import { useRemoteResource } from '../hooks/useRemoteResource';
import { stepAvailability, savedStepFeedback } from '../utils/activitySteps';

function AttemptContent({ attemptId }) {
  const navigate = useNavigate();
  const loadProfile = useCallback(() => learningRequest('/persuasive-profile'), []);
  const { data: profile } = useRemoteResource(loadProfile);
  const load = useCallback((config) => getAttempt(attemptId, config), [attemptId]);
  const { data: attempt, loading, error, retry, update } = useRemoteResource(load);
  const [pending, setPending] = useState(null);
  const [actionError, setActionError] = useState('');
  const [feedback, setFeedback] = useState({});
  const [confirmAbandon, setConfirmAbandon] = useState(false);
  const busy = useRef(false);
  async function act(kind, operation) {
    if (busy.current) return;
    busy.current = true; setPending(kind); setActionError('');
    const token = getToken();
    try {
      const data = await operation();
      if (token !== getToken()) return;
      update(data.attempt || data);
      if (data.step_id) setFeedback((previous) => ({ ...previous, [data.step_id]: data.feedback }));
      setConfirmAbandon(false);
      if (kind === 'abandon' && token === getToken()) navigate('/progresso');
    } catch (failure) { setActionError(apiErrorMessage(failure)); }
    finally { busy.current = false; setPending(null); }
  }
  if (loading) return <LoadingState message="Carregando atividade…" />;
  if (error) return <ErrorState description={error} onRetry={retry} />;
  const content = attempt.activity.content;
  if (!content || content.schema_version !== 1 || attempt.execution_state.schema_version !== 1) return <ErrorState title="Conteúdo indisponível" description="Não foi possível abrir esta versão da atividade." onRetry={retry} />;
  const completed = attempt.status === 'completed';
  const abandoned = attempt.status === 'abandoned';
  const closed = completed || abandoned;
  const availability = stepAvailability(content.steps, attempt.execution_state);
  const visible = availability.filter((row) => row.reachable === true || attempt.execution_state.completed_steps.includes(row.step.id));
  const guided = profile?.strategies.some(s => ['small_steps', 'structured_guidance'].includes(s.code));
  const nextStep = visible.find(row => row.available && !attempt.execution_state.completed_steps.includes(row.step.id));
  const presented = guided ? visible.filter(row => attempt.execution_state.completed_steps.includes(row.step.id) || row === nextStep) : visible;
  const finalStepId = availability.some((row) => row.reachable == null) ? null : visible.at(-1)?.step.id;
  return <>
    <LearningExperience attemptId={attemptId} completed={completed} closed={closed} />
    <h1 className="text-2xl font-bold text-gray-900">{attempt.activity.title}</h1>
    <p className="text-gray-500 mt-1">{attempt.competency?.name}</p>
    <p className="text-sm text-gray-500 mt-3">Nível {attempt.activity.level}{attempt.activity.difficulty && ` · ${attempt.activity.difficulty}`}{attempt.activity.estimated_minutes != null && ` · ${attempt.activity.estimated_minutes} min estimados`}</p>
    <p className="text-gray-700 whitespace-pre-wrap my-5">{content.introduction}</p>
    {attempt.activity.instructions && <p className="text-sm text-gray-500 whitespace-pre-wrap mb-5">{attempt.activity.instructions}</p>}
    <div className="mb-6">
      <p className="text-sm text-gray-700 mb-2">Progresso: {attempt.progress_percent}%</p>
      <div role="progressbar" aria-label="Progresso da atividade" aria-valuemin={0} aria-valuemax={100} aria-valuenow={attempt.progress_percent} className="h-2 rounded-full bg-gray-100 overflow-hidden"><div className="h-full bg-purple-600 transition-all" style={{ width: `${attempt.progress_percent}%` }} /></div>
    </div>
    {completed && <div role="status" className="rounded-xl bg-green-50 p-5 mb-5 text-green-800"><h2 className="font-bold">Atividade concluída!</h2><p className="mt-2 text-sm">Sua prática foi registrada. Novas avaliações permitem observar mudanças nas competências.</p><Link to="/progresso" className="inline-block mt-3 underline">Ver meu progresso</Link></div>}
    {abandoned && <div role="status" className="rounded-xl bg-gray-50 p-5 mb-5 text-gray-700">Atividade abandonada. Suas respostas enviadas continuam no histórico. <Link to="/progresso" className="underline">Ver histórico</Link></div>}
    {actionError && <div className="mb-4"><ErrorState title="Não foi possível concluir a ação" description={actionError} onRetry={() => { setActionError(''); retry(); }} /></div>}
    {guided && !closed && <p className="my-3">Uma etapa por vez: envie sua resposta para abrir o próximo passo.</p>}
    <div className="space-y-5">{presented.map(({ step, available }, index) => {
      const saved = attempt.execution_state.completed_steps.includes(step.id);
      const messages = saved ? feedback[step.id] ?? savedStepFeedback(step, attempt.execution_state.answers[step.id]) : [];
      return <div key={step.id}>
        <ActivityStepRenderer key={`${step.id}:${saved ? 'saved' : 'draft'}`} step={step} number={index + 1} answer={attempt.execution_state.answers[step.id]} reflection={attempt.execution_state.reflections[step.id]} reflectionPrompt={step.id === finalStepId ? content.final_reflection : null} completed={saved} disabled={Boolean(pending) || closed || !available} sending={pending === step.id} onSubmit={(stepId, data) => act(stepId, () => submitStep(attemptId, stepId, data))} />
        {!saved && !closed && !available && <p className="text-sm text-gray-500 mt-2">Conclua as etapas obrigatórias anteriores para continuar.</p>}
        {messages.length > 0 && <div role="status" className="mt-3 rounded-xl bg-purple-50 p-4 text-sm text-purple-800">{messages.map((message, index) => <p key={index} className="whitespace-pre-wrap">{message}</p>)}</div>}
      </div>;
    })}</div>
    {!closed && <p className="text-xs text-gray-500 mt-5">As respostas são salvas ao enviar cada etapa. Textos ainda não enviados não são preservados ao sair.</p>}
    {!closed && content.completion_mode === 'explicit' && <button disabled={Boolean(pending)} onClick={() => act('complete', () => completeActivity(attemptId))} className="mt-5 w-full bg-purple-800 text-white p-3 rounded-xl disabled:opacity-50">{pending === 'complete' ? 'Concluindo…' : 'Concluir atividade'}</button>}
    {!closed && (confirmAbandon ? <div role="group" aria-label="Confirmar abandono" className="mt-6 rounded-xl border border-red-200 p-4">
      <p className="text-sm text-gray-700">Abandonar esta tentativa? Suas respostas enviadas ficarão no histórico, mas esta tentativa não poderá ser retomada.</p>
      <div className="flex flex-wrap gap-3 mt-3"><button disabled={Boolean(pending)} onClick={() => act('abandon', () => abandonActivity(attemptId))} className="rounded-lg bg-red-700 text-white px-4 py-2 disabled:opacity-50">{pending === 'abandon' ? 'Abandonando…' : 'Confirmar abandono'}</button><button disabled={Boolean(pending)} onClick={() => setConfirmAbandon(false)} className="text-gray-600 px-4 py-2">Continuar atividade</button></div>
    </div> : <button disabled={Boolean(pending)} onClick={() => setConfirmAbandon(true)} className="mt-6 text-sm text-gray-500">Abandonar atividade</button>)}
    <div className="flex flex-wrap gap-5 mt-6"><button disabled={Boolean(pending)} onClick={retry} className="text-sm text-purple-800">Atualizar atividade</button><Link to="/progresso" className="text-sm text-purple-800">Meu progresso</Link></div>
  </>;
}
export default function Challenge() {
  const { attemptId } = useParams();
  return <div className="min-h-screen bg-white"><Header /><PageWrapper>
    <Link to="/recomendacoes" className="inline-block text-sm text-gray-500 mb-6">← Voltar às recomendações</Link>
    <AttemptContent key={attemptId} attemptId={attemptId} />
  </PageWrapper></div>;
}
