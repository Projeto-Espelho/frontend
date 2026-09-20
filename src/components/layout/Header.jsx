import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-md mx-auto px-5 h-14 flex items-center">
        <Link to="/" className="font-bold text-indigo-700">
          SoftSkills Lab
        </Link>
      </div>
    </header>
  );
}