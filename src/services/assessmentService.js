import { QUESTIONS } from '../data/questions';
import { api } from './api';
import { USE_MOCK_API } from './mockMode';

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

// GET /instruments/current
export async function getCurrentInstrument() {
  if (!USE_MOCK_API) {
    const { data } = await api.get('/instruments/current');
    return data;
  }
  await delay();
  return { id: 1, name: 'Avaliação SoftSkills Lab' };
}

// eslint-disable-next-line no-unused-vars
export async function getQuestions(instrumentId) {
  if (!USE_MOCK_API) {
    // TODO(T30): a Tabela 2 do relatório não lista rota de perguntas;
    // confirmar se elas vêm dentro de /instruments/current.
    const instrument = await getCurrentInstrument();
    return instrument.questions;
  }
  await delay();
  return QUESTIONS;
}

// POST /assessments
export async function startAssessment() {
  if (!USE_MOCK_API) {
    const { data } = await api.post('/assessments');
    return data;
  }
  await delay();
  return { id: crypto.randomUUID() };
}

// PUT /assessments/{id}/responses/{question_id}
export async function submitResponse(assessmentId, questionId, optionId) {
  if (!USE_MOCK_API) {
    // TODO(T30): confirmar o nome do campo do corpo (option_id?).
    await api.put(`/assessments/${assessmentId}/responses/${questionId}`, {
      option_id: optionId,
    });
    return;
  }
  await delay(100);
  // no-op no mock
}

// POST /assessments/{id}/complete
export async function completeAssessment(assessmentId) {
  if (!USE_MOCK_API) {
    const { data } = await api.post(`/assessments/${assessmentId}/complete`);
    return data;
  }
  await delay();
  // o backend deve devolver score/level calculados; por enquanto o cálculo
  // continua local, em scoreCalculator.js (remover na T37)
  return { id: assessmentId, completed: true };
}

// GET /assessments/{id}/results
export async function getResults(assessmentId) {
  if (!USE_MOCK_API) {
    const { data } = await api.get(`/assessments/${assessmentId}/results`);
    return data;
  }
  await delay();
  return null; // hoje o cálculo é local, via getResults() do contexto
}

export async function getHistory() {
  // TODO(T30): a Tabela 2 não tem rota de histórico de avaliações.
  await delay();
  return [];
}