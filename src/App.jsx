import { lazy, Suspense } from 'react';
import { Navigate, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AssessmentProvider } from './context/AssessmentContext';
import BottomNav from './components/layout/BottomNav';
import ProtectedRoute from './components/common/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ErrorBoundary from './components/common/ErrorBoundary';

const Assessment = lazy(() => import('./pages/Assessment'));
const Results = lazy(() => import('./pages/Results'));
const Recommendations = lazy(() => import('./pages/Recommendations'));
const Challenge = lazy(() => import('./pages/Challenge'));
const Progress = lazy(() => import('./pages/Progress'));
const Profile = lazy(() => import('./pages/Profile'));
const HowItWorks = lazy(() => import('./pages/HowItWorks'));
const NotFound = lazy(() => import('./pages/NotFound'));

function PageFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center text-gray-500">
      Carregando...
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AssessmentProvider>
        <ErrorBoundary>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/entrar" element={<Navigate to="/login" replace />} />
              <Route path="/cadastro" element={<Register />} />
              <Route path="/como-funciona" element={<HowItWorks />} />
              <Route path="*" element={<NotFound />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/avaliacao" element={<Assessment />} />
                <Route path="/resultado" element={<Results />} />
                <Route path="/recomendacoes" element={<Recommendations />} />
                <Route path="/desafio/:id" element={<Challenge />} />
                <Route path="/progresso" element={<Progress />} />
                <Route path="/perfil" element={<Profile />} />
              </Route>
            </Routes>
          </Suspense>
        </ErrorBoundary>
        <BottomNav />
      </AssessmentProvider>
    </AuthProvider>
  );
}

export default App;