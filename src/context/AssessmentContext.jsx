import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getQuestions } from '../services/assessmentService';
import { calculateResults, findFocusCompetency } from '../utils/scoreCalculator';
import { AssessmentContext } from './contextStore';

const STORAGE_KEY = 'softskills-assessment';

function buildHappyPathAnswers(questions) {
  return questions.reduce((acc, question) => {
    const bestOption = question.options.reduce((best, option) => {
      if (option.score > best.score) return option;
      return best;
    }, question.options[0]);

    acc[question.id] = bestOption.id;
    return acc;
  }, {});
}

function isHappyPathDemo(search) {
  return new URLSearchParams(search).get('demo') === 'happy';
}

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
  const location = useLocation();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const demoMode = isHappyPathDemo(location.search);

  const [currentIndex, setCurrentIndex] = useState(() => {
    const saved = loadFromStorage();
    return saved?.currentIndex ?? 0;
  });

  const [answers, setAnswers] = useState(() => {
    const saved = loadFromStorage();
    return saved?.answers ?? {};
  });
  const [completed, setCompleted] = useState(() => {
    const saved = loadFromStorage();
    return saved?.completed ?? false;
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
    saveToStorage({ currentIndex, answers, completed });
  }, [currentIndex, answers, completed]);

  useEffect(() => {
    if (!demoMode || !questions.length) return;

    // Demo mode fills answers after the questions are loaded.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAnswers((prev) => {
      if (Object.keys(prev).length === questions.length) return prev;
      return buildHappyPathAnswers(questions);
    });
  }, [demoMode, questions]);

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
    setCompleted(false);
    localStorage.removeItem(STORAGE_KEY);
  }

  function markCompleted() {
    setCompleted(true);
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
        completed,
        selectedOption: answers[currentQuestion?.id] ?? null,
        selectAnswer,
        goNext,
        goBack,
        reset,
        markCompleted,
        getResults,
      }}
    >
      {children}
    </AssessmentContext.Provider>
  );
}