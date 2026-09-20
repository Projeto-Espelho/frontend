import { NavLink } from 'react-router-dom';
import { useAssessment } from '../../hooks/useAssessment';

const items = [
  { to: '/', icon: '🏠', label: 'Início', requiresResult: false },
  { to: '/avaliacao', icon: '📝', label: 'Avaliar', requiresResult: false },
  { to: '/resultado', icon: '📊', label: 'Resultado', requiresResult: true },
  { to: '/recomendacoes', icon: '🎯', label: 'Atividades', requiresResult: true },
  { to: '/progresso', icon: '📈', label: 'Progresso', requiresResult: true },
];

export default function BottomNav() {
  const { answers } = useAssessment();
  const hasResult = Object.keys(answers).length > 0;

  return (
    <nav
      aria-label="Navegação principal"
      className="fixed bottom-0 inset-x-0 z-20 bg-white border-t border-slate-200 pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="max-w-md mx-auto flex">
        {items.map(({ to, label, icon, requiresResult }) => {
          const locked = requiresResult && !hasResult;
          const base = 'flex flex-col items-center gap-0.5 py-2 text-xs';

          if (locked) {
          return (
            <span
              key={to}
              aria-disabled="true"
              className={`${base} flex-1 text-slate-300 cursor-not-allowed`}
            >
              <span aria-hidden>{icon}</span>
              {label}
            </span>
          );
          }

          return (
            <li key={to} className="flex-1">
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `${base} ${isActive ? 'text-indigo-600 font-semibold' : 'text-slate-500'}`
                }
              >
                <span aria-hidden>{icon}</span>
                {label}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}