import { api } from './api';
import { USE_MOCK_API } from './mockMode';
import { loadCompleted, computeStats, WEEKLY_GOAL } from '../utils/completedActivities';

const delay = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms));

// GET /progress
// TODO(T30): confirmar com o Davi o formato final; o mock usa { completed, stats, weeklyGoal }.
export async function getProgress() {
  if (!USE_MOCK_API) {
    const { data } = await api.get('/progress');
    return data;
  }
  await delay();
  const completed = loadCompleted();
  return { completed, stats: computeStats(completed), weeklyGoal: WEEKLY_GOAL };
}