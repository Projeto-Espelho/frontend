import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';

function ThemeSwitch() {
  const { isDark, toggle } = useTheme();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
      title={isDark ? 'Modo escuro ativado' : 'Modo claro ativado'}
      onClick={toggle}
      className="ss-theme-switch"
    >
      <span aria-hidden="true" className="ss-theme-switch-label">{isDark ? 'Escuro' : 'Claro'}</span>
      <span aria-hidden="true" className="ss-theme-switch-track">
        <span className="ss-theme-switch-thumb">{isDark ? '☾' : '☀'}</span>
      </span>
    </button>
  );
}

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <header className="ss-container ss-header">
      <div className="ss-header-inner">
        <Link to="/" className="ss-brand"><span aria-hidden="true" className="ss-brand-mark">◈</span><span>SoftSkills Lab</span></Link>
        <div className="ss-header-controls">
          <ThemeSwitch />
          {user ? <button onClick={() => { logout(); navigate('/entrar', { replace: true }); }} className="ss-header-action">Sair</button>
            : <Link to="/entrar" className="ss-header-action">Entrar</Link>}
        </div>
      </div>
    </header>
  );
}
