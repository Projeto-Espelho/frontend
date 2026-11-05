import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import { getActivities } from '../services/activityService';
import { COMPETENCIES } from '../data/competencies';
import { useAssessment } from '../hooks/useAssessment';
import { loadCompleted } from '../utils/completedActivities';

const DIFFICULTY_LABEL = {
  facil: 'Fácil',
  medio: 'Médio',
  dificil: 'Difícil',
};

function competencyTitle(key) {
  return COMPETENCIES[key]?.title ?? key;
}

export default function Recommendations() {
  const navigate = useNavigate();
  return <div className="min-h-screen bg-white"><Header /><main className="max-w-3xl mx-auto px-8 py-12">
    <h1 className="text-2xl font-bold text-gray-900">Atividades recomendadas para você</h1>
    <p className="text-gray-500 mt-1 mb-8">Atividades de demonstração. As recomendações personalizadas estarão disponíveis em breve.</p>
    <div className="flex gap-6 border-b border-gray-200 text-sm mb-5"><button className="pb-3 border-b-2 border-purple-600 text-purple-700 font-medium">Todas</button><button className="pb-3 text-gray-500">Para você</button><button className="pb-3 text-gray-500">Concluídas</button></div>
    <div className="space-y-3">{activities.map((activity, index) => <article key={activity.title} className="flex items-center gap-4 rounded-xl border border-gray-200 p-4">
      <div className={`w-12 h-12 rounded-lg ${activity.color} flex items-center justify-center text-2xl`}>{activity.icon}</div><div className="flex-1"><div className="flex items-center gap-2"><h2 className="font-semibold text-gray-900">{activity.title}</h2>{index === 0 && <span className="text-[10px] text-red-600 bg-red-50 px-2 py-1 rounded-full">Prioritária</span>}</div><p className="text-sm text-gray-600 mt-1">{activity.category}</p><p className="text-xs text-gray-400 mt-2">◷ {activity.time} &nbsp; · &nbsp; {activity.level}</p></div><button onClick={() => navigate(index === 0 ? '/desafio' : '/desafio')} className="border border-purple-200 text-purple-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-purple-50">Ver detalhes</button>
    </article>)}</div>
  </main></div>;
}