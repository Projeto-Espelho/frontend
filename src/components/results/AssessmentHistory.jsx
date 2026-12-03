import { useCallback, useState } from 'react';
import { useRemoteResource } from '../../hooks/useRemoteResource';
import { learningRequest as request } from '../../services/learningService';
import { apiErrorMessage } from '../../services/api';
export default function AssessmentHistory() {
  const [offset,setOffset]=useState(0),[selected,setSelected]=useState(null),[error,setError]=useState('');
  const load=useCallback(()=>request(`/assessments/history?limit=10&offset=${offset}`),[offset]);
  const {data,error:loadError,retry}=useRemoteResource(load);
  async function show(id){try{setSelected(await request(`/assessments/${id}/result`));setError('');}catch(e){setError(apiErrorMessage(e));}}
  return <section className="my-6"><h2 className="text-xl">Histórico de avaliações</h2>{(error||loadError)&&<p role="alert">{error||loadError}<button onClick={retry}>Tentar novamente</button></p>}{data?.items.map(a=><div key={a.id} className="border-b py-3"><span>{new Date(a.started_at).toLocaleString('pt-BR')} · {a.completed_at?'Concluída':'Em andamento'}</span>{a.result_id&&<button className="underline ml-2" onClick={()=>show(a.id)}>Consultar resultado</button>}</div>)}<button disabled={!offset} onClick={()=>setOffset(Math.max(0,offset-10))}>Anterior</button><button className="ml-4" disabled={!data||offset+10>=data.total} onClick={()=>setOffset(offset+10)}>Próxima</button>{selected&&<div className="border rounded p-4"><h3>Resultado de {new Date(selected.completed_at).toLocaleString('pt-BR')}</h3>{selected.scores.map(s=><p key={s.competency_id}>{s.name}: {s.normalized_score}/100 · {s.level}</p>)}<button onClick={()=>setSelected(null)}>Fechar resultado histórico</button></div>}</section>;
}
