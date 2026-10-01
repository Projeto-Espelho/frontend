import { useState, useEffect } from 'react';
import { getQuestions } from '../services/assessmentService';
import { calculateResults, findFocusCompetency } from '../utils/scoreCalculator';
import { AssessmentContext } from './contextStore';

const STORAGE_KEY = 'softskills-assessment';

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveToStorage(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // localStorage indisponível (modo privado, quota cheia, etc) — segue sem persistir
  }
}

export function AssessmentProvider({ children }) {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentIndex, setCurrentIndex] = useState(() => {
    const saved = loadFromStorage();
    return saved?.currentIndex ?? 0;
  });

  const [answers, setAnswers] = useState(() => {
    const saved = loadFromStorage();
    return saved?.answers ?? {};
  });

  useEffect(() => {
    let cancelled = false;

    async function loadQuestions() {
      try {
        setLoading(true);
        const data = await getQuestions(1); // instrumentId fixo por enquanto
        if (!cancelled) setQuestions(data);
      } catch (err) {
        if (!cancelled) setError(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadQuestions();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    saveToStorage({ currentIndex, answers });
  }, [currentIndex, answers]);

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const progress = totalQuestions
    ? Math.round(((currentIndex + 1) / totalQuestions) * 100)
    : 0;
  const isLastQuestion = currentIndex === totalQuestions - 1;

  function selectAnswer(optionId) {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionId }));
  }

  function goNext() {
    if (!isLastQuestion) setCurrentIndex((i) => i + 1);
  }

  function goBack() {
    if (currentIndex > 0) setCurrentIndex((i) => i - 1);
  }

  function reset() {
    setCurrentIndex(0);
    setAnswers({});
    localStorage.removeItem(STORAGE_KEY);
  }

  function getResults() {
    const results = calculateResults(answers);
    return { results, focus: findFocusCompetency(results) };
  }

  return (
    <AssessmentContext.Provider
      value={{
        loading,
        error,
        currentQuestion,
        currentIndex,
        totalQuestions,
        progress,
        isLastQuestion,
        answers,
        selectedOption: answers[currentQuestion?.id] ?? null,
        selectAnswer,
        goNext,
        goBack,
        reset,
        getResults,
      }}
    >
      {children}
    </AssessmentContext.Provider>
  );
}