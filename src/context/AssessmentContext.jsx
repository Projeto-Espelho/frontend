import { createContext, useContext, useState, useEffect } from 'react';
import { QUESTIONS } from '../data/questions';
import { calculateResults, findFocusCompetency } from '../utils/scoreCalculator';

const AssessmentContext = createContext(null);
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
  const [currentIndex, setCurrentIndex] = useState(() => {
    const saved = loadFromStorage();
    return saved?.currentIndex ?? 0;
  });

  const [answers, setAnswers] = useState(() => {
    const saved = loadFromStorage();
    return saved?.answers ?? {};
  });

  useEffect(() => {
    saveToStorage({ currentIndex, answers });
  }, [currentIndex, answers]);

  const currentQuestion = QUESTIONS[currentIndex];
  const totalQuestions = QUESTIONS.length;
  const progress = Math.round(((currentIndex + 1) / totalQuestions) * 100);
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

export function useAssessment() {
  const context = useContext(AssessmentContext);
  if (!context) {
    throw new Error('useAssessment precisa estar dentro de AssessmentProvider');
  }
  return context;
}