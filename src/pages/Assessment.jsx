import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import Button from '../components/common/Button';
import PageWrapper from '../components/layout/PageWrapper';
import Header from '../components/layout/Header';
import { useAssessment } from '../hooks/useAssessment';
import { getActivities, getActivity } from '../services/activityService';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';

export default function Assessment() {
  useEffect(() => {
    getActivities().then((data) => console.log('Atividades:', data));
    getActivity(1).then((data) => console.log('Atividade 1:', data));
    getActivity(999).catch((err) => console.log('Erro esperado:', err.message));
  }, []);

  const navigate = useNavigate();
  const {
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
        <div className="w-full h-2 bg-gray-100 rounded-full mb-8">
          <div
            className="h-2 bg-purple-800 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        <h2 className="text-lg font-semibold text-gray-900 mb-6">
          {currentQuestion.text}
        </h2>

        <div className="space-y-3">
          {currentQuestion.options.map((option) => {
            const isSelected = selectedOption === option.id;
            return (
              <button
                key={option.id}
                onClick={() => selectAnswer(option.id)}
                className={`w-full flex items-center gap-3 text-left border rounded-xl px-4 py-3 transition ${
                  isSelected
                    ? 'border-purple-800 bg-purple-50'
                    : 'border-gray-200 active:border-purple-400'
                }`}
              >
                <span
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