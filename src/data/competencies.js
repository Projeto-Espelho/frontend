export const COMPETENCIES = {
  conscienciosidade: {
    id: 'conscienciosidade',
    title: 'Conscienciosidade',
    icon: '✅',
    iconBg: 'bg-blue-50',
    barColor: 'bg-blue-400',
    description: 'Organização, persistência, autodisciplina e confiabilidade.',
  },
  extroversao: {
    id: 'extroversao',
    title: 'Extroversão',
    icon: '💬',
    iconBg: 'bg-yellow-50',
    barColor: 'bg-yellow-400',
    description: 'Comunicação, iniciativa social, energia e assertividade.',
  },
  neuroticismo: {
    id: 'neuroticismo',
    title: 'Estabilidade emocional',
    icon: '🌿',
    iconBg: 'bg-purple-50',
    barColor: 'bg-purple-400',
    description: 'Calma sob pressão, controle do estresse e equilíbrio do humor (inverso de Neuroticismo).',
  },
};

export const LEVELS = [
  { level: 1, label: 'Inicial', min: 0 },
  { level: 2, label: 'Em desenvolvimento', min: 25 },
  { level: 3, label: 'Intermediário', min: 50 },
  { level: 4, label: 'Avançado', min: 75 },
];