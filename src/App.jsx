import { Routes, Route } from 'react-router-dom';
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

function App() {
  return (
    <AssessmentProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/avaliacao" element={<Assessment />} />
        <Route path="/resultado" element={<Results />} />
        <Route path="/recomendacoes" element={<Recommendations />} />
        <Route path="/desafio" element={<Challenge />} />
        <Route path="/progresso" element={<Progress />} />
        <Route path="/perfil" element={<Profile />} />
        <Route path="/como-funciona" element={<HowItWorks />} />
        <Route path="/entrar" element={<Login />} />
      </Routes>
      <BottomNav />
    </AssessmentProvider>
  );
}

export default App;
