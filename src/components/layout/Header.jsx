import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export default function Header() {
  const { user, logout } = useAuth();
  return (
    <header className="flex items-center px-5 py-4 border-b border-gray-100 max-w-md mx-auto">
      <span className="text-purple-800 font-bold text-lg">◈</span>
      <span className="font-semibold text-gray-800 ml-2">SoftSkills Lab</span>
      {user ? <button onClick={logout} className="ml-auto text-sm text-purple-800">Sair</button>
        : <Link to="/entrar" className="ml-auto text-sm text-purple-800">Entrar</Link>}
    </header>
  );
}