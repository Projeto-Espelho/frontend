import { useAuth } from '../hooks/useAuth';
import Header from '../components/layout/Header';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import { useAuth } from '../hooks/useAuth';
import { useAssessment } from '../hooks/useAssessment';
import { clearCompleted } from '../utils/completedActivities';

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export default function Profile() {
  const navigate = useNavigate();
  const { user } = useAuth();
  return <div className="min-h-screen bg-white"><Header /><main className="max-w-2xl mx-auto px-8 py-12"><div className="flex items-center gap-5 border-b border-gray-200 pb-8"><div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center text-4xl">👨🏻‍💻</div><div><h1 className="text-2xl font-bold text-gray-900">{user.name}</h1><p className="text-gray-500">{user.email}</p><p className="text-xs text-gray-400 mt-1">Membro desde {new Date(user.created_at).toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' })}</p></div><button className="ml-auto border border-gray-200 px-3 py-2 rounded-lg text-sm">Editar perfil</button></div>
    <section className="border border-gray-200 rounded-xl p-5 mt-7"><h2 className="font-semibold text-gray-900">Sobre você (demonstração)</h2><div className="grid gap-4 mt-5 text-sm"><p>◉ <span className="text-gray-500 ml-2">Objetivo</span><strong className="block ml-6 mt-1 font-normal text-gray-700">Desenvolver minhas habilidades para crescer profissionalmente e resolver problemas complexos.</strong></p><p>◷ <span className="text-gray-500 ml-2">Disponibilidade</span><strong className="block ml-6 mt-1 font-normal text-gray-700">30 minutos por dia</strong></p><p>⌘ <span className="text-gray-500 ml-2">Áreas de interesse</span><strong className="block ml-6 mt-1 font-normal text-gray-700">Tecnologia · Inovação · Resolução de problemas</strong></p></div></section>
    <section className="border border-gray-200 rounded-xl p-5 mt-5"><h2 className="font-semibold text-gray-900">Histórico de avaliações (demonstração)</h2><div className="flex justify-between border-t border-gray-100 mt-4 pt-4 text-sm"><span>12/06/2026<br /><small className="text-gray-400">Avaliação completa</small></span><button onClick={() => navigate('/resultado')} className="text-purple-700">Ver resultado</button></div></section><button onClick={() => navigate('/como-funciona')} className="mt-7 text-sm text-purple-700 font-medium">Entenda como funciona →</button>
  </main></div>;
}