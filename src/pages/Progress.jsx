import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import CompetencyRadar from '../components/results/CompetencyRadar';
import { useAssessment } from '../hooks/useAssessment';
import { COMPETENCIES } from '../data/competencies';
import { loadCompleted, computeStats, WEEKLY_GOAL } from '../utils/completedActivities';

const DIFFICULTY_LABEL = { facil: 'Fácil', ok: 'Na medida', dificil: 'Difícil' };

function formatMinutes(total) {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return h > 0 ? `${h}h ${m}m` : `${m} min`;
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
}

export default function Progress() {
  const navigate = useNavigate();
  return <div className="min-h-screen bg-white"><Header /><main className="max-w-3xl mx-auto px-8 py-12"><h1 className="text-2xl font-bold text-gray-900">Meu progresso</h1><p className="text-gray-500 mt-1">Prévia com dados de demonstração. O acompanhamento do progresso estará disponível em breve.</p>
    <div className="flex gap-6 border-b border-gray-200 mt-8 text-sm"><button className="pb-3 border-b-2 border-purple-600 text-purple-700 font-medium">Visão geral</button><button className="pb-3 text-gray-500">Atividades</button><button className="pb-3 text-gray-500">Histórico de avaliações</button></div>
    <section className="mt-7 border border-gray-200 rounded-xl p-6"><h2 className="font-semibold text-gray-900 mb-6">Evolução nas competências</h2><div className="space-y-5">{skills.map(([title, level, color, width]) => <div key={title}><div className="flex justify-between text-sm mb-2"><span className="text-gray-700">{title}</span><span className="font-medium text-gray-900">{level}</span></div><div className="h-2 rounded-full bg-gray-100"><div className={`h-2 rounded-full ${color}`} style={{ width }} /></div></div>)}</div></section>
    <div className="grid grid-cols-4 gap-3 mt-6">{[['3', 'Esta semana'], ['12', 'Total'], ['8h 30m', 'Tempo total'], ['7', 'Sequência atual']].map(([value, label]) => <div key={label} className="rounded-lg bg-gray-50 p-4 text-center"><b className="text-lg text-gray-900">{value}</b><p className="text-xs text-gray-500 mt-1">{label}</p></div>)}</div><div className="flex gap-4 mt-7"><button onClick={() => navigate('/recomendacoes')} className="text-sm text-purple-700 font-medium">Ver novas atividades →</button><button onClick={() => navigate('/perfil')} className="text-sm text-purple-700 font-medium">Ver meu perfil →</button></div>
  </main></div>;
}