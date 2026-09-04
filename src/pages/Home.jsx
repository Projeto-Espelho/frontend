import Header from '../components/layout/Header';
import CompetencyCard from '../components/home/CompetencyCard';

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
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="max-w-3xl mx-auto px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-4">
          Desenvolva suas <span className="text-purple-600">soft skills.</span>
          <br />
          Transforme seu futuro.
        </h1>

        <p className="text-gray-600 mb-8 max-w-md">
          Avalie suas competências, receba recomendações personalizadas e
          evolua com atividades práticas e desafiadoras.
        </p>

        <button className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-lg transition">
          Iniciar avaliação →
        </button>

        <p className="text-sm text-gray-500 mt-4">
          Já tem conta? <a href="#" className="text-purple-600 font-medium">Entrar</a>
        </p>

        <section className="mt-16">
          <h2 className="text-sm font-medium text-gray-500 mb-4">
            As três competências avaliadas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {competencies.map((c) => (
              <CompetencyCard key={c.title} {...c} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}