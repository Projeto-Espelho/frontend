import { Link } from 'react-router-dom';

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

export default function Header() {
  return (
    <header className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="w-full max-w-3xl mx-auto px-8 h-14 flex items-center justify-between">
        <Link to="/" className="font-bold text-purple-800">
          SoftSkills Lab
        </Link>
        <Link
          to="/perfil"
          aria-label="Abrir perfil"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-purple-100 bg-purple-50 text-purple-800 transition hover:bg-purple-100"
        >
          <PersonIcon />
        </Link>
      </div>
    </header>
  );
}