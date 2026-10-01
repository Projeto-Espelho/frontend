import { QUESTIONS } from '../data/questions';

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getCurrentInstrument() {
  await delay();
  return { id: 1, name: 'Avaliação SoftSkills Lab' };
}

// eslint-disable-next-line no-unused-vars
export async function getQuestions(instrumentId) {
  await delay();
  return QUESTIONS;
}

export async function startAssessment() {
  await delay();
  return { id: crypto.randomUUID() };
}

// eslint-disable-next-line no-unused-vars
export async function submitResponse(assessmentId, questionId, optionId) {
  await delay(100);
  // no-op no mock — a Etapa 10 troca por PUT /assessments/{id}/responses/{question_id}
}

export async function completeAssessment(assessmentId) {
  await delay();
  // o roadmap prevê que este endpoint retorne score/level calculados no backend;
  // por enquanto retorna só a confirmação, o cálculo local continua em scoreCalculator.js
  return { id: assessmentId, completed: true };
}

// eslint-disable-next-line no-unused-vars
export async function getResults(assessmentId) {
  await delay();
  return null; // preenchido de verdade na Etapa 10; hoje o cálculo é local via getResults() do contexto
}

export async function getHistory() {
  await delay();
  return [];
}