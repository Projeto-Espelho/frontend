import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';
import RequireAuth from './components/auth/RequireAuth';
import { AssessmentProvider } from './context/AssessmentContext';
import BottomNav from './components/layout/BottomNav';
import Home from './pages/Home';
import Assessment from './pages/Assessment';
import Results from './pages/Results';
import Recommendations from './pages/Recommendations';
import Challenge from './pages/Challenge';
import Progress from './pages/Progress';
import Profile from './pages/Profile';
import HowItWorks from './pages/HowItWorks';
import Login from './pages/Login';
import NotFound from './pages/NotFound';

function Application() {
  const { user } = useAuth();
  return (
    <AssessmentProvider key={user?.id || 'guest'}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/avaliacao" element={<RequireAuth><Assessment /></RequireAuth>} />
        <Route path="/resultado" element={<RequireAuth><Results /></RequireAuth>} />
        <Route path="/recomendacoes" element={<RequireAuth><Recommendations /></RequireAuth>} />
        <Route path="/desafio/:attemptId" element={<RequireAuth><Challenge /></RequireAuth>} />
        <Route path="/progresso" element={<RequireAuth><Progress /></RequireAuth>} />
        <Route path="/perfil" element={<RequireAuth><Profile /></RequireAuth>} />
        <Route path="/como-funciona" element={<HowItWorks />} />
        <Route path="/entrar" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <BottomNav />
    </AssessmentProvider>
  );
}

export default function App() {
  return <AuthProvider><Application /></AuthProvider>;
}
