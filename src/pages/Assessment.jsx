import { useRef } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import PageWrapper from '../components/layout/PageWrapper';
import Header from '../components/layout/Header';
import { useAssessment } from '../hooks/useAssessment';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';

export default function Assessment() {
  const navigate = useNavigate();
  const finishing = useRef(false);
  const {
    answers,
    completed,
    loading,
    error,
    currentQuestion,
    currentIndex,
    totalQuestions,
    progress,
    isLastQuestion,
    selectedOption,
    markCompleted,
    selectAnswer,
    goNext,
    goBack,
  } = useAssessment();

  function handleNext() {
    if (isLastQuestion) {
      finishing.current = true;
      markCompleted();
      navigate('/resultado');
    } else {
      goNext();
    }
  }

  function handleBack() {
    if (currentIndex === 0) {
      navigate('/');
    } else {
      goBack();
    }
  }

  function handleOptionKeyDown(event, index) {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const options = currentQuestion.options;
    const nextIndex = (index + step + options.length) % options.length;
    selectAnswer(options[nextIndex].id);
    event.currentTarget.parentElement.querySelectorAll('[role="radio"]')[nextIndex]?.focus();
  }

  // A avaliação é feita uma única vez: quem já concluiu volta para o início.
  const alreadyDone =
    completed && totalQuestions > 0 && Object.keys(answers).length >= totalQuestions;
  if (alreadyDone && !finishing.current) {
    return <Navigate to="/" replace />;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <PageWrapper>
          <LoadingState message="Carregando perguntas..." />
        </PageWrapper>
      </div>
    );
  }

  if (error || !currentQuestion) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <PageWrapper>
          <ErrorState
            title="Não foi possível carregar a avaliação"
            description="Tente novamente em instantes."
            onRetry={() => window.location.reload()}
          />
        </PageWrapper>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <PageWrapper>
        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span>Pergunta {currentIndex + 1} de {totalQuestions}</span>
          <span>{progress}%</span>
        </div>
        <div
          className="w-full h-2 bg-gray-100 rounded-full mb-8"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          aria-label="Progresso da avaliação"
        >
          <div
            className="h-2 bg-purple-800 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div key={currentQuestion.id} className="question-fade">
        <h2 id="question-title" className="text-lg font-semibold text-gray-900 mb-6">
          {currentQuestion.text}
        </h2>

        <div className="space-y-3" role="radiogroup" aria-labelledby="question-title">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedOption === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                tabIndex={isSelected || (!selectedOption && index === 0) ? 0 : -1}
                onKeyDown={(event) => handleOptionKeyDown(event, index)}
                onClick={() => selectAnswer(option.id)}
                className={`w-full flex items-center gap-3 text-left border rounded-xl px-4 py-3 transition ${
                  isSelected
                    ? 'border-purple-800 bg-purple-50'
                    : 'border-gray-200 active:border-purple-400'
                } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700`}
              >
                <span
                  aria-hidden="true"
                  className={`w-7 h-7 shrink-0 rounded-full border flex items-center justify-center text-xs font-medium ${
                    isSelected
                      ? 'border-purple-800 bg-purple-800 text-white'
                      : 'border-gray-300 text-gray-500'
                  }`}
                >
                  {option.id.toUpperCase()}
                </span>
                <span className="text-gray-700 text-sm">{option.text}</span>
              </button>
            );
          })}
        </div>
        </div>

        <div className="mt-8 space-y-3">
          <Button
            onClick={handleNext}
            disabled={!selectedOption}
          >
            {isLastQuestion ? 'Ver resultado →' : 'Próxima →'}
          </Button>
          <button
            onClick={handleBack}
            className="w-full text-gray-500 py-2 text-sm font-medium"
          >
            Voltar
          </button>
        </div>
      </PageWrapper>
    </div>
  );
}