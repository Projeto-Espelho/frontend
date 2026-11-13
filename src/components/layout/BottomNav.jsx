import { NavLink, useLocation } from 'react-router-dom';

const items = [
  { to: '/', icon: '🏠', label: 'Início' },
  { to: '/resultado', icon: '📊', label: 'Resultado' },
  { to: '/recomendacoes', icon: '🎯', label: 'Atividades' },
  { to: '/progresso', icon: '📈', label: 'Progresso' },
  { to: '/perfil', icon: '◉', label: 'Perfil' },
];
export default function BottomNav() {
  const { pathname } = useLocation();
  if (pathname === '/entrar') return null;
  return <nav aria-label="Navegação principal" className="fixed bottom-0 inset-x-0 z-20 bg-white border-t border-slate-200 pb-[env(safe-area-inset-bottom)]">
    <ul className="max-w-md mx-auto flex">{items.map(({ to, label, icon }) => <li key={to} className="flex-1">
      <NavLink to={to} end={to === '/'} className={({ isActive }) => `flex flex-col items-center gap-0.5 py-3 text-xs ${isActive ? 'text-purple-700 font-semibold' : 'text-slate-500'}`}><span aria-hidden="true">{icon}</span>{label}</NavLink>
    </li>)}</ul>
  </nav>;
}
