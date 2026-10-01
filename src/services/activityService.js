const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

// Mock temporário — mesmo formato que a Etapa 6 vai consumir
const MOCK_ACTIVITIES = [
  {
    id: 1,
    title: 'Reescreva um problema em 3 frases',
    competency: 'resolucao',
    duration: 15,
    difficulty: 'facil',
    reason: 'Sua avaliação indicou espaço para evoluir em Resolução de Problemas Complexos.',
    description: 'Pratique sintetizar um problema real do seu dia a dia em no máximo 3 frases, identificando causa, impacto e possível caminho de solução.',
    steps: [
      'Escolha um problema que você enfrentou recentemente.',
      'Escreva a causa em uma frase.',
      'Escreva o impacto em uma frase.',
      'Escreva um possível caminho de solução em uma frase.',
    ],
  },
  {
    id: 2,
    title: 'Brainstorm de 5 minutos',
    competency: 'criatividade',
    duration: 10,
    difficulty: 'facil',
    reason: 'Atividade recomendada para fortalecer Criatividade e Iniciativa.',
    description: 'Liste o máximo de ideias possíveis para resolver um problema, sem filtrar nenhuma nos primeiros 5 minutos.',
    steps: [
      'Defina um problema ou desafio.',
      'Cronometre 5 minutos.',
      'Anote toda ideia que vier, sem julgar.',
      'Ao final, escolha as 2 mais promissoras.',
    ],
  },
];

export async function getActivities() {
  await delay();
  return MOCK_ACTIVITIES;
}

export async function getActivity(activityId) {
  await delay();
  const activity = MOCK_ACTIVITIES.find((a) => a.id === Number(activityId));
  if (!activity) throw new Error('Atividade não encontrada');
  return activity;
}

export async function startActivity(activityId) {
  await delay(150);
  return { activityId, startedAt: new Date().toISOString() };
}

export async function completeActivity(activityId, feedback) {
  await delay(150);
  return { activityId, completedAt: new Date().toISOString(), feedback };
}