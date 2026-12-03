import { Navigate, useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import { useAssessment } from '../hooks/useAssessment';

export default function Assessment() {
  const navigate = useNavigate();
  const {
    currentQuestion,
    currentIndex,
    totalQuestions,
    progress,
    isLastQuestion,
    selectedOption,
    selectAnswer,
    goNext,
    goBack,
    loading, submitting, error, retry, reset, assessmentCompleted,
  } = useAssessment();

  async function handleNext() {
    if (await goNext()) navigate('/resultado');
  }

  function handleBack() {
    if (currentIndex === 0) {
      navigate('/');
    } else {
      goBack();
    }
  }

  if (assessmentCompleted) return <Navigate to="/resultado" replace />;
  if (loading || !currentQuestion) return <div className="min-h-screen bg-white"><Header compact />
    <main className="max-w-md mx-auto px-5 py-8 pb-24">
      <p role={!loading && error ? 'alert' : 'status'}>{loading ? 'Carregando avaliação…' : error || 'Nenhuma pergunta disponível no momento.'}</p>
      {!loading && <div className="mt-4 space-x-4"><button onClick={retry} className="text-purple-800">Tentar novamente</button><button onClick={reset} className="text-purple-800">Recomeçar avaliação</button></div>}
    </main>
  </div>;

  return (
    <div className="min-h-screen bg-white">
      <Header compact />

      <main className="w-full max-w-md mx-auto px-5 py-8 pb-24">
        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span>Pergunta {currentIndex + 1} de {totalQuestions}</span>
          <span>{progress}%</span>
        </div>
        <div role="progressbar" aria-label="Perguntas respondidas" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} className="w-full h-2 bg-gray-100 rounded-full mb-8">
          <div
            className="h-2 bg-purple-800 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        <h2 className="text-lg font-semibold text-gray-900 mb-6">
          {currentQuestion.text}
        </h2>

        <div className="space-y-3">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedOption === option.id;
            return (
              <button
                key={option.id}
                aria-pressed={isSelected}
                onClick={() => selectAnswer(option.id)}
                disabled={submitting}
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
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="text-gray-700 text-sm">{option.text}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 space-y-3">
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <button
            onClick={handleNext}
            disabled={submitting || (currentQuestion.is_required && !selectedOption)}
            className="w-full bg-purple-800 hover:bg-purple-900 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-4 rounded-xl font-medium transition"
          >
            {submitting ? 'Salvando…' : isLastQuestion ? 'Ver resultado →' : 'Próxima →'}
          </button>
          <button
            onClick={handleBack}
            disabled={submitting}
            className="w-full text-gray-500 py-2 text-sm font-medium"
          >
            Voltar
          </button>
        </div>
      </main>
    </div>
  );
}
