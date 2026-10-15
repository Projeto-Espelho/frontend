import Header from '../components/layout/Header';
import CompetencyCard from '../components/home/CompetencyCard';
import Button from '../components/common/Button';
import PageWrapper from '../components/layout/PageWrapper';
import { Link, useNavigate } from 'react-router-dom';
import { useAssessment } from '../hooks/useAssessment';

const competencies = [
  {
    icon: '💡',
    title: 'Criatividade, Originalidade e Iniciativa',
    description: 'Gere ideias novas, tome iniciativas e transforme oportunidades em ações.',
    bgColor: 'bg-yellow-50',
  },
  {
    icon: '🧩',
    title: 'Resolução de Problemas Complexos',
    description: 'Analise desafios e encontre soluções eficazes e sustentáveis.',
    bgColor: 'bg-blue-50',
  },
  {
    icon: '🧠',
    title: 'Pensamento Crítico e Inovação',
    description: 'Questione, analise informações e proponha melhorias com base em evidências.',
    bgColor: 'bg-purple-50',
  },
];

export default function Home() {
  const { answers, totalQuestions, reset } = useAssessment();
  const navigate = useNavigate();

  function handleStart() {
    if (Object.keys(answers).length >= totalQuestions) reset();
    navigate('/avaliacao');
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <PageWrapper>
        <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-4">
          Desenvolva suas <span className="text-purple-800">soft skills.</span>
          <br />
          Transforme seu futuro.
        </h1>

        <p className="text-gray-600 mb-6">
          Avalie suas competências, receba recomendações personalizadas e
          evolua com atividades práticas e desafiadoras.
        </p>

        <Button onClick={handleStart}>
          Iniciar avaliação →
        </Button>

        <p className="text-sm text-gray-500 mt-4 text-center">
          Já tem conta? <Link to="/login" className="text-purple-800 font-medium">Entrar</Link>
        </p>

        <section className="mt-12">
          <h2 className="text-sm font-medium text-gray-500 mb-4">
            As três competências avaliadas
          </h2>
          <div className="space-y-3">
            {competencies.map((c) => (
              <CompetencyCard key={c.title} {...c} />
            ))}
          </div>
        </section>
      </PageWrapper>
    </div>
  );
}