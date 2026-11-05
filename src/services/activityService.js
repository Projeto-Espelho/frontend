import { api } from './api';
import { USE_MOCK_API } from './mockMode';

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

// Mock temporário — mesmo formato que a Etapa 6 vai consumir
const MOCK_ACTIVITIES = [
  {
    id: 1,
    title: 'Planeje o seu dia de amanhã',
    competency: 'conscienciosidade',
    duration: 15,
    difficulty: 'facil',
    reason: 'Sua avaliação indicou espaço para evoluir em Conscienciosidade (organização e rotina).',
    description: 'Monte um plano simples para o seu dia seguinte, com prioridades e horários, e veja o quanto ele ajuda a manter a rotina.',
    steps: [
      'Liste as tarefas de amanhã.',
      'Marque as 3 mais importantes.',
      'Defina um horário para cada uma.',
      'Separe o que precisa estar à mão para começar.',
    ],
  },
  {
    id: 2,
    title: 'Puxe uma conversa curta',
    competency: 'extroversao',
    duration: 10,
    difficulty: 'facil',
    reason: 'Atividade recomendada para exercitar Extroversão (iniciar conversas).',
    description: 'Dê um pequeno passo de interação: puxe uma conversa curta com alguém do seu dia a dia.',
    steps: [
      'Escolha uma pessoa com quem você conversa pouco.',
      'Faça uma pergunta aberta sobre algo que ela gosta.',
      'Escute e responda com uma pergunta de acompanhamento.',
      'Anote como foi a conversa.',
    ],
  },
  {
    id: 3,
    title: 'Pausa de respiração de 5 minutos',
    competency: 'neuroticismo',
    duration: 5,
    difficulty: 'facil',
    reason: 'Atividade recomendada para lidar melhor com o estresse (Neuroticismo).',
    description: 'Faça uma pausa guiada para desacelerar quando perceber tensão ou preocupação.',
    steps: [
      'Sente-se em um lugar tranquilo.',
      'Inspire contando 4 segundos e expire contando 6, por 2 minutos.',
      'Nomeie em uma frase o que está te preocupando.',
      'Escolha um próximo passo pequeno para esse assunto.',
    ],
  },
];

// Mesma rota de getRecommendations (GET /recommendations); remover daqui quando a tela migrar (T32).
export async function getActivities() {
  if (!USE_MOCK_API) {
    const { data } = await api.get('/recommendations');
    return data;
  }
  await delay();
  return MOCK_ACTIVITIES;
}

export async function getActivity(activityId) {
  if (!USE_MOCK_API) {
    // TODO(T30): a Tabela 2 não lista GET /activities/{id}; pedir ao Davi.
    const { data } = await api.get(`/activities/${activityId}`);
    return data;
  }
  await delay();
  const activity = MOCK_ACTIVITIES.find((a) => a.id === Number(activityId));
  if (!activity) throw new Error('Atividade não encontrada');
  return activity;
}

// POST /activities/{id}/start
export async function startActivity(activityId) {
  if (!USE_MOCK_API) {
    const { data } = await api.post(`/activities/${activityId}/start`);
    return data;
  }
  await delay(150);
  return { activityId, startedAt: new Date().toISOString() };
}

// POST /activities/{id}/complete
export async function completeActivity(activityId, feedback) {
  if (!USE_MOCK_API) {
    const { data } = await api.post(`/activities/${activityId}/complete`, feedback);
    return data;
  }
  await delay(150);
  return { activityId, completedAt: new Date().toISOString(), feedback };
}