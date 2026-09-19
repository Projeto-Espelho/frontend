import { NavLink } from 'react-router-dom';
import { useAssessment } from '../../context/AssessmentContext';

const tabs = [
  { to: '/', icon: '🏠', label: 'Início', requiresResult: false },
  { to: '/avaliacao', icon: '📝', label: 'Avaliação', requiresResult: false },
  { to: '/recomendacoes', icon: '🎯', label: 'Recomendações', requiresResult: true },
  { to: '/progresso', icon: '📊', label: 'Progresso', requiresResult: true },
  { to: '/perfil', icon: '👤', label: 'Perfil', requiresResult: false },
];

export default function BottomNav() {
  const { answers } = useAssessment();
  const hasResult = Object.keys(answers).length > 0;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-between px-2 py-2 max-w-md mx-auto">
      {tabs.map((tab) => {
        const isLocked = tab.requiresResult && !hasResult;

        if (isLocked) {
          return (
            <span
              key={tab.to}
              className="flex flex-col items-center gap-1 px-3 py-1 text-xs text-gray-300 cursor-not-allowed"
            >
              <span className="text-lg opacity-40">{tab.icon}</span>
              {tab.label}
            </span>
          );
        }

        return (
          <NavLink
            key={tab.to}
            to={tab.to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-3 py-1 text-xs ${
                isActive ? 'text-purple-800 font-medium' : 'text-gray-400'
              }`
            }
          >
            <span className="text-lg">{tab.icon}</span>
            {tab.label}
          </NavLink>
        );
      })}
    </nav>
  );
}