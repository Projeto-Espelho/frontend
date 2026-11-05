import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import { useAuth } from '../hooks/useAuth';
import { useAssessment } from '../hooks/useAssessment';
import { clearCompleted } from '../utils/completedActivities';

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export default function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { answers, totalQuestions, completed, getResults, reset } = useAssessment();

  const answeredCount = Object.keys(answers).length;
  const isComplete = completed && totalQuestions > 0 && answeredCount >= totalQuestions;
  const focus = isComplete ? getResults().focus : null;

  function handleLogout() {
    reset(); // evita que o próximo usuário veja as respostas deste
    clearCompleted();
    navigate('/login', {
      replace: true,
      state: { from: { pathname: '/' } },
    });
    logout();
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="w-full max-w-3xl mx-auto px-8 py-8 pb-24">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-full bg-purple-100 text-purple-800 flex items-center justify-center text-xl font-semibold">
            {getInitials(user.name)}
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">{user.name}</h1>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
        </div>

        <h2 className="text-sm font-medium text-gray-500 mb-3">Histórico de avaliações</h2>
        <div className="border border-gray-100 rounded-xl p-4 mb-8">
          {answeredCount === 0 && (
            <p className="text-sm text-gray-500">
              Você ainda não fez nenhuma avaliação.
            </p>
          )}

          {answeredCount > 0 && !isComplete && (
            <div>
              <p className="text-sm font-medium text-gray-800">Avaliação em andamento</p>
              <p className="text-xs text-gray-500 mt-1">
                {answeredCount} de {totalQuestions} perguntas respondidas
              </p>
              <button
                onClick={() => navigate('/avaliacao')}
                className="mt-3 text-sm font-medium text-purple-800"
              >
                Continuar →
              </button>
            </div>
          )}

          {isComplete && (
            <div>
              <p className="text-sm font-medium text-gray-800">Avaliação completa</p>
              <p className="text-xs text-gray-500 mt-1">
                Foco principal: {focus.title}
              </p>
              <button
                onClick={() => navigate('/resultado')}
                className="mt-3 text-sm font-medium text-purple-800"
              >
                Ver resultado →
              </button>
            </div>
          )}
        </div>

        <button
          onClick={handleLogout}
          className="w-full border border-gray-200 text-gray-600 font-medium py-3 rounded-xl"
        >
          Sair
        </button>
      </main>
    </div>
  );
}