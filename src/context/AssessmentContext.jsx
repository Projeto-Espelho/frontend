import { useEffect, useRef, useState } from 'react';
import { AssessmentContext } from '../hooks/useAssessment';
import { useAuth } from '../hooks/useAuth';
import { api, apiErrorMessage } from '../services/api';

function readDraft(key) {
  try { return JSON.parse(sessionStorage.getItem(key)) || {}; }
  catch { return {}; }
}

export function AssessmentProvider({ children }) {
  const { user } = useAuth();
  const storageKey = `softskills-assessment:${user?.id || 'guest'}`;
  const initial = useRef(readDraft(storageKey));
  const [sessionId, setSessionId] = useState(() => readDraft(storageKey).sessionId || null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [assessment, setAssessment] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(Boolean(user));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);
  const busy = useRef(false);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    async function load() {
      try {
        const saved = initial.current;
        let questionnaire;
        let restoredAnswers = {};
        let restoredResult = null;
        if (saved.sessionId) {
          const { data } = await api.get(`/assessments/${saved.sessionId}`);
          questionnaire = data.assessment;
          restoredAnswers = Object.fromEntries(data.responses.map((r) => [r.question_id, r.option_id]));
          if (data.status === 'completed') {
            restoredResult = (await api.get(`/assessments/${saved.sessionId}/result`)).data;
          }
        } else {
          questionnaire = (await api.get('/assessments/active')).data;
        }
        // Keep an unsent selection only when its IDs still belong to this questionnaire.
        for (const question of questionnaire.questions) {
          const optionId = saved.answers?.[question.id];
          if (question.options.some((option) => option.id === optionId)) restoredAnswers[question.id] = optionId;
        }
        if (!cancelled) {
          setAssessment(questionnaire);
          setAnswers(restoredAnswers);
          const index = Number.isInteger(saved.currentIndex) ? saved.currentIndex : 0;
          setCurrentIndex(Math.max(0, Math.min(index, questionnaire.questions.length - 1)));
          setResult(restoredResult);
          setError('');
        }
      } catch (failure) {
        if (!cancelled) setError(apiErrorMessage(failure));
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [user, reload]);

  useEffect(() => {
    if (!user || loading || !assessment) return;
    try { sessionStorage.setItem(storageKey, JSON.stringify({ sessionId, currentIndex, answers })); }
    catch { /* The API remains the source of persisted responses. */ }
  }, [user, loading, assessment, storageKey, sessionId, currentIndex, answers]);

  const questions = assessment?.questions || [];
  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  function selectAnswer(optionId) {
    if (submitting) return;
    setAnswers((previous) => ({ ...previous, [currentQuestion.id]: optionId }));
    setError('');
  }

  async function goNext() {
    if (busy.current || !currentQuestion) return false;
    busy.current = true;
    setSubmitting(true);
    setError('');
    let id = sessionId;
    try {
      if (!id) {
        const { data } = await api.post('/assessments/start');
        id = data.id;
        setSessionId(id);
        // Save the session immediately so a later network failure can be recovered.
        initial.current = { sessionId: id, currentIndex, answers };
        try { sessionStorage.setItem(storageKey, JSON.stringify(initial.current)); } catch { /* optional cache */ }
        if (data.assessment_version_id !== assessment.id) {
          setAssessment(null);
          const detail = (await api.get(`/assessments/${id}`)).data;
          setAssessment(detail.assessment);
          setAnswers({});
          setCurrentIndex(0);
          setError('A avaliação foi atualizada. Responda a versão disponível agora.');
          return false;
        }
      }
      const responses = Object.entries(answers).map(([question_id, option_id]) => ({ question_id, option_id }));
      if (responses.length) await api.post(`/assessments/${id}/responses`, { responses });
      if (isLastQuestion) {
        const { data } = await api.post(`/assessments/${id}/complete`);
        setResult(data);
        return true;
      }
      setCurrentIndex((index) => index + 1);
      return false;
    } catch (failure) {
      // A completion may have committed even if its HTTP response was lost.
      if (id) {
        try {
          const { data } = await api.get(`/assessments/${id}/result`);
          setResult(data);
          return true;
        } catch { /* In-progress sessions keep the current answers for retry. */ }
      }
      setError(apiErrorMessage(failure));
      return false;
    } finally {
      busy.current = false;
      setSubmitting(false);
    }
  }

  function goBack() { if (!submitting) setCurrentIndex((index) => Math.max(0, index - 1)); }

  function reset() {
    initial.current = {};
    sessionStorage.removeItem(storageKey);
    setSessionId(null);
    setCurrentIndex(0);
    setAnswers({});
    setResult(null);
    setAssessment(null);
    setError('');
    setLoading(true);
    setReload((value) => value + 1);
  }

  function retry() {
    initial.current = readDraft(storageKey);
    setLoading(true);
    setReload((value) => value + 1);
  }

  return <AssessmentContext.Provider value={{
    currentQuestion, currentIndex, totalQuestions: questions.length,
    progress: questions.length ? Math.round(((currentIndex + 1) / questions.length) * 100) : 0,
    isLastQuestion, answers, selectedOption: answers[currentQuestion?.id] || null,
    selectAnswer, goNext, goBack, reset, retry, result, loading, submitting, error,
  }}>{children}</AssessmentContext.Provider>;
}
