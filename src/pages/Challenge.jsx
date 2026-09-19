import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';

export default function Challenge() {
  const navigate = useNavigate();
  return <div className="min-h-screen bg-white"><Header /><main className="max-w-2xl mx-auto px-8 py-10">
    <button onClick={() => navigate('/recomendacoes')} className="text-sm text-gray-500 mb-6">← Voltar</button>
    <h1 className="text-2xl font-bold text-gray-900">Desafio: 5 Porquês</h1><p className="text-gray-500 mt-1">Resolução de Problemas Complexos</p>
    <div className="grid grid-cols-3 gap-3 my-7"><div className="rounded-lg bg-gray-50 p-3 text-sm"><b>◷ 10 min</b><br /><span className="text-gray-500">Tempo</span></div><div className="rounded-lg bg-gray-50 p-3 text-sm"><b>★ Iniciante</b><br /><span className="text-gray-500">Nível</span></div><div className="rounded-lg bg-gray-50 p-3 text-sm"><b>⌘ Causas</b><br /><span className="text-gray-500">Habilidade</span></div></div>
    <section className="border border-gray-200 rounded-xl p-6"><h2 className="font-semibold text-gray-900">Sobre esta atividade</h2><p className="text-sm text-gray-600 mt-3">Escolha um problema real que você enfrentou recentemente e pergunte “por quê?” cinco vezes, aprofundando-se cada vez mais até chegar na causa raiz do problema.</p><ol className="list-decimal pl-5 text-sm text-gray-700 space-y-2 mt-5"><li>Descreva o problema em uma frase.</li><li>Pergunte “por quê?” e anote a resposta.</li><li>Repita o processo mais quatro vezes.</li><li>Identifique a causa raiz.</li><li>Pense em possíveis soluções.</li></ol></section>
    <div className="flex justify-between mt-8"><button className="border border-gray-200 px-4 py-2 rounded-lg text-sm">Salvar rascunho</button><button onClick={() => navigate('/progresso')} className="bg-purple-700 text-white px-5 py-2 rounded-lg text-sm font-medium">Marcar como concluída</button></div>
  </main></div>;
}