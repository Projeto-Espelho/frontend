import Header from '../components/layout/Header';
import { useNavigate } from 'react-router-dom';

const steps = [['1', 'Avaliação', 'Responda perguntas baseadas em situações reais do dia a dia.'], ['2', 'Diagnóstico', 'Analisamos suas respostas e identificamos seus pontos fortes e oportunidades de melhoria.'], ['3', 'Recomendações', 'Indicamos atividades personalizadas para desenvolver as habilidades que você precisa.'], ['4', 'Prática', 'Você realiza os desafios e aplica os aprendizados na prática.'], ['5', 'Evolução', 'Acompanhe seu progresso e veja sua evolução crescer a cada atividade.']];

export default function HowItWorks() {
  const navigate = useNavigate();
  return <div className="min-h-screen bg-white"><Header /><main className="max-w-2xl mx-auto px-8 py-12"><h1 className="text-2xl font-bold text-gray-900">Como funciona?</h1><p className="text-gray-500 mt-1 mb-8">Nossa plataforma segue 5 passos para apoiar seu desenvolvimento.</p><div className="space-y-3">{steps.map(([number, title, description]) => <div key={number} className="flex gap-4 border border-gray-200 rounded-xl p-4"><span className="w-7 h-7 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-semibold text-sm shrink-0">{number}</span><div><h2 className="font-semibold text-gray-900">{title}</h2><p className="text-sm text-gray-600 mt-1">{description}</p></div></div>)}</div><button onClick={() => navigate('/')} className="mt-8 bg-purple-700 text-white px-5 py-3 rounded-lg text-sm font-medium">Voltar ao início</button></main></div>;
}