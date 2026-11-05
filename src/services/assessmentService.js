import { QUESTIONS } from '../data/questions';
import { api } from './api';
import { USE_MOCK_API } from './mockMode';

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

// GET /assessment-instruments
export async function getCurrentInstrument() {
  if (USE_MOCK_API) {
    await delay();
    return { id: 1, name: 'Avaliação SoftSkills Lab' };
  }

  try {
    // Mapeia para a rota real do FastAPI
    const { data } = await api.get('/assessment-instruments');
    if (Array.isArray(data) && data.length > 0) {
      return data[0];
    }
    return { id: 1, name: 'Avaliação SoftSkills Lab' };
  } catch (error) {
    console.warn('Backend sem instrumento cadastrado ou rota indisponível. Usando mock local:', error);
    return { id: 1, name: 'Avaliação SoftSkills Lab' };
  }
}

export async function getQuestions(versionOrInstrumentId) {
  if (USE_MOCK_API) {
    await delay();
    return QUESTIONS;
  }

  try {
    // Tenta buscar as perguntas da versão no backend (GET /questions/version/{version_id})
    if (versionOrInstrumentId) {
      const { data } = await api.get(`/questions/version/${versionOrInstrumentId}`);
      if (Array.isArray(data) && data.length > 0) {
        return data;
      }
    }
    return QUESTIONS;
  } catch (error) {
    console.warn('Não foi possível carregar perguntas do backend. Usando QUESTIONS local:', error);
    return QUESTIONS;
  }
}

// POST /assessments
export async function startAssessment() {
  if (USE_MOCK_API) {
    await delay();
    return { id: crypto.randomUUID() };
  }

  try {
    const { data } = await api.post('/assessments');
    return data;
  } catch (error) {
    console.warn('Rota POST /assessments pendente no backend. Gerando ID local para a sessão:', error);
    return { id: crypto.randomUUID() };
  }
}

// PUT /assessments/{id}/responses/{question_id}
export async function submitResponse(assessmentId, questionId, optionId) {
  if (USE_MOCK_API) {
    await delay(100);
    return;
  }

  try {
    await api.put(`/assessments/${assessmentId}/responses/${questionId}`, {
      option_id: optionId,
    });
  } catch (error) {
    console.warn('Rota PUT /assessments/.../responses pendente no backend. Registrando localmente:', error);
  }
}

// POST /assessments/{id}/complete
export async function completeAssessment(assessmentId) {
  if (USE_MOCK_API) {
    await delay();
    return { id: assessmentId, completed: true };
  }

  try {
    const { data } = await api.post(`/assessments/${assessmentId}/complete`);
    return data;
  } catch (error) {
    console.warn('Rota POST /assessments/.../complete pendente no backend. Finalizando via scoreCalculator local:', error);
    return { id: assessmentId, completed: true };
  }
}

// GET /assessments/{id}/results
export async function getResults(assessmentId) {
  if (USE_MOCK_API) {
    await delay();
    return null;
  }

  try {
    const { data } = await api.get(`/assessments/${assessmentId}/results`);
    return data;
  } catch (error) {
    console.warn('Rota GET /assessments/.../results pendente no backend. Usando cálculo local:', error);
    return null;
  }
}

export async function getHistory() {
  await delay();
  return [];
}