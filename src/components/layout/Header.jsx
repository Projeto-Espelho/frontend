import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export default function Header({ compact = false }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <header className={`flex items-center w-full py-4 border-b border-gray-100 mx-auto ${compact ? 'max-w-md px-5' : 'max-w-3xl px-8'}`}>
      <span className="text-purple-800 font-bold text-lg">◈</span>
      <span className="font-semibold text-gray-800 ml-2">SoftSkills Lab</span>
      {user ? <button onClick={() => { logout(); navigate('/entrar', { replace: true }); }} className="ml-auto text-sm text-purple-800">Sair</button>
        : <Link to="/entrar" className="ml-auto text-sm text-purple-800">Entrar</Link>}
    </header>
  );
}
