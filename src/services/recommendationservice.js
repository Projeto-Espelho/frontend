import { api } from './api';
import { USE_MOCK_API } from './mockMode';
import { getActivities } from './activityService';

// GET /recommendations
// No mock devolve a lista de atividades; a ordenação pelo foco principal
// ainda é feita na tela e passa para o backend na T37.
export async function getRecommendations() {
  if (!USE_MOCK_API) {
    const { data } = await api.get('/recommendations');
    return data;
  }
  return getActivities();
}