import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import PageWrapper from '../components/layout/PageWrapper';
import CompetencyBar from '../components/results/CompetencyBar';
import CompetencyRadar from '../components/results/CompetencyRadar';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import EmptyState from '../components/common/EmptyState';
import { COMPETENCIES, findFocusScore } from '../data/competencies';
import { useAssessment } from '../hooks/useAssessment';

export default function Results() {
  const navigate = useNavigate();
  const { result, reset, resultLoading, resultError, retry } = useAssessment();
  const focus = result ? (result.scores.find((score) => score.competency_id === result.focus_competency_id) ?? findFocusScore(result.scores)) : null;
  return <div className="min-h-screen bg-white"><Header /><PageWrapper>
    <h1 className="text-2xl font-bold text-gray-900">Seu resultado</h1>
    <p className="text-gray-500 mt-1 mb-6">Confira seu desempenho nas competências avaliadas.</p>
    {resultLoading ? <LoadingState message="Carregando resultado…" /> : resultError ? <ErrorState description={resultError} onRetry={retry} /> : !result ?
      <EmptyState title="Nenhuma avaliação disponível neste navegador" description="Faça uma avaliação para consultar seu resultado e suas recomendações." actionLabel="Fazer avaliação" onAction={() => navigate('/avaliacao')} /> : <>
        <p className="text-sm text-gray-500">Avaliação concluída em {new Date(result.completed_at).toLocaleDateString('pt-BR')}.</p>
        <CompetencyRadar results={result.scores} />
        <div className="border border-gray-100 rounded-xl px-4 mb-6">
          {result.scores.map((score) => <CompetencyBar key={score.competency_id} icon={COMPETENCIES[score.code]?.icon || '◈'} iconBg="bg-purple-50" barColor="bg-purple-600" title={score.name} level={score.level_number} levelLabel={score.level} percent={score.normalized_score} />)}
        </div>
        {focus && <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 mb-6">
          <span className="text-amber-600 text-sm font-medium">Foco principal</span>
          <h2 className="font-semibold text-gray-900 mt-1">{focus.name}</h2>
          <p className="text-sm text-gray-600 mt-1">Foco identificado nesta avaliação. A prática não altera as pontuações deste resultado.</p>
        </div>}
        <button onClick={() => navigate('/recomendacoes')} className="w-full bg-purple-800 text-white py-4 rounded-xl mb-3">Ver recomendações →</button>
      </>}
    {!resultLoading && <button onClick={() => { reset(); navigate('/avaliacao'); }} className="w-full border border-gray-200 text-gray-600 py-3 rounded-xl">Fazer nova avaliação</button>}
  </PageWrapper></div>;
}
