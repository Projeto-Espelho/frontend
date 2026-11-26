export const COMPETENCIES = {
  comprometimento: { id: 'comprometimento', title: 'Comprometimento', shortLabel: 'Compromisso', icon: '🤝', iconBg: 'bg-blue-50', barColor: 'bg-blue-400', description: 'Responsabilidade, constância e cumprimento do que foi combinado.' },
  gestao_tempo: { id: 'gestao_tempo', title: 'Gestão de Tempo', shortLabel: 'Tempo', icon: '⏰', iconBg: 'bg-cyan-50', barColor: 'bg-cyan-400', description: 'Organização, priorização e uso planejado do tempo.' },
  gestao_estresse: { id: 'gestao_estresse', title: 'Gestão de Estresse', shortLabel: 'Estresse', icon: '🌿', iconBg: 'bg-purple-50', barColor: 'bg-purple-400', description: 'Organização do dia a dia sob pressão e equilíbrio diante de demandas.' },
  comunicacao: { id: 'comunicacao', title: 'Comunicação', shortLabel: 'Comunicação', icon: '💬', iconBg: 'bg-yellow-50', barColor: 'bg-yellow-400', description: 'Clareza, escuta e troca eficaz com outras pessoas.' },
  motivacao: { id: 'motivacao', title: 'Motivação', shortLabel: 'Motivação', icon: '🔥', iconBg: 'bg-orange-50', barColor: 'bg-orange-400', description: 'Energia, iniciativa e persistência em direção a objetivos.' },
  assertividade: { id: 'assertividade', title: 'Assertividade', shortLabel: 'Assertividade', icon: '🎯', iconBg: 'bg-green-50', barColor: 'bg-green-400', description: 'Expressar opiniões e limites com respeito e firmeza.' },
};

export const COMPETENCY_ORDER = Object.keys(COMPETENCIES);

export const LEVELS = [
  { level: 1, label: 'Inicial', min: 0 },
  { level: 2, label: 'Em desenvolvimento', min: 25 },
  { level: 3, label: 'Intermediário', min: 50 },
  { level: 4, label: 'Avançado', min: 75 },
];

export function findFocusScore(scores = []) {
  return [...scores].sort((a, b) => {
    if (a.normalized_score !== b.normalized_score) return a.normalized_score - b.normalized_score;
    return COMPETENCY_ORDER.indexOf(a.code) - COMPETENCY_ORDER.indexOf(b.code);
  })[0];
}
