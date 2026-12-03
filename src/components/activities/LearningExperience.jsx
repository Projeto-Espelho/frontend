import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { learningRequest as request } from '../../services/learningService';
import { apiErrorMessage } from '../../services/api';
import { useInteractionSignals } from '../../hooks/useInteractionSignals';
const destinations = { collaboration:'/aprendizagem/preferencias', cooperation:'/aprendizagem/preferencias', balanced_participation:'/aprendizagem/preferencias', individual_goals:'/aprendizagem/preferencias', moderate_goals:'/aprendizagem/preferencias', optional_goals:'/aprendizagem/preferencias', detailed_planning:'/aprendizagem/preferencias', self_monitoring:'/progresso', recognition:'/aprendizagem/preferencias', scenario_variety:'/trilhas', moderate_variety:'/trilhas', clear_routine:'/aprendizagem/preferencias', challenge_incentives:'/trilhas', gradual_challenge:'/trilhas', transparent_recommendations:'/trilhas' };
export function Strategy({ profile, strategy }) {
  const ref=useRef(null), key=useRef(crypto.randomUUID());
  useEffect(()=>{
    let visible = false, sent = false;
    const present = () => {
      if (!visible || sent || document.visibilityState !== 'visible') return;
      sent = true;
      request('/strategy-exposures', { profile_id: profile.id, strategy_code: strategy.code, action: 'presented', request_key: `${key.current}_presented` }).catch(() => { sent = false; });
    };
    const observer = new IntersectionObserver(entries => { visible = entries.some(e => e.isIntersecting); present(); }, { threshold: 0.7 });
    observer.observe(ref.current); document.addEventListener('visibilitychange', present);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', present); };
  },[profile.id,strategy.code]);
  const [open,setOpen]=useState(false);
  function use(){request('/strategy-exposures',{profile_id:profile.id,strategy_code:strategy.code,action:'used',request_key:`${key.current}_used`}).catch(()=>{});setOpen(true);}
  return <aside ref={ref} className="bg-purple-50 text-purple-900 rounded-xl p-4 my-3"><p>{strategy.message}</p>{destinations[strategy.code]?<Link className="underline" to={destinations[strategy.code]} onClick={use}>Explorar esta opção</Link>:<><button className="underline" onClick={use}>Preparar minha prática</button>{open&&<label className="block mt-2">{strategy.code.includes('feedback')?'Qual ajuste você gostaria de experimentar?':'Qual pequena ação você pode realizar agora?'}<textarea className="w-full border rounded p-2" aria-label="Reflexão privada, não enviada" /><span className="text-xs">Anotação privada nesta tela; não é enviada nem salva.</span></label>}</>}</aside>;
}
export default function LearningExperience({ attemptId, completed, closed }) {
  const [profile,setProfile]=useState(null),[error,setError]=useState(''),[saved,setSaved]=useState(false),[pending,setPending]=useState(false);
  useEffect(()=>{let cancelled=false;request('/persuasive-profile').then(p=>{if(!cancelled)setProfile(p);}).catch(()=>{});return()=>{cancelled=true;};},[]);
  useInteractionSignals(attemptId, closed);
  return <>{profile?.strategies.filter(s=>s.category==='dialogue'||s.code==='structured_guidance'||s.code==='private_reflection').map(s=><Strategy key={`${profile.id}-${s.code}`} profile={profile} strategy={s}/>)}{completed&&!saved&&<form className="border p-4 rounded-xl my-5" onSubmit={async e=>{e.preventDefault();if(pending)return;const f=new FormData(e.currentTarget);setPending(true);try{await request(`/activity-attempts/${attemptId}/experience`,Object.fromEntries(['usefulness','clarity','satisfaction','relevance'].map(k=>[k,Number(f.get(k))])));setSaved(true);}catch(e){setError(apiErrorMessage(e));}finally{setPending(false);}}}><h2 className="font-bold">Como foi sua experiência? (opcional)</h2>{[['usefulness','Utilidade'],['clarity','Clareza'],['satisfaction','Satisfação'],['relevance','Relevância']].map(([k,l])=><label className="block my-3" key={k}>{l}<select name={k} required className="border p-2 ml-3" defaultValue=""><option value="" disabled>Escolha de 1 a 5</option>{[1,2,3,4,5].map(v=><option key={v} value={v}>{v}{v===1?' — Muito baixa':v===5?' — Muito alta':''}</option>)}</select></label>)}{error&&<p role="alert">{error}</p>}<button disabled={pending} className="bg-purple-800 text-white rounded p-3">Enviar avaliação</button></form>}{saved&&<p role="status">Obrigado! Sua experiência foi registrada.</p>}</>;
}
