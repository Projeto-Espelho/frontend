import { Link } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';

const iconButton =
  'flex h-9 w-9 items-center justify-center rounded-full border border-purple-100 bg-purple-50 text-purple-800 transition hover:bg-purple-100';

function PersonIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <circle cx="12" cy="8" r="3.25" />
      <path strokeLinecap="round" d="M5.5 20c.7-3.2 2.9-5 6.5-5s5.8 1.8 6.5 5" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" />
    </svg>
  );
}

export default function Header() {
  const { isDark, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="w-full max-w-3xl mx-auto px-8 h-14 flex items-center justify-between">
        <Link to="/" className="font-bold text-purple-800">
          SoftSkills Lab
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label="Modo escuro"
            aria-pressed={isDark}
            title={isDark ? 'Voltar ao modo claro' : 'Ativar modo escuro'}
            className={iconButton}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
          <Link to="/perfil" aria-label="Abrir perfil" className={iconButton}>
            <PersonIcon />
          </Link>
        </div>
      </div>
    </header>
  );
}