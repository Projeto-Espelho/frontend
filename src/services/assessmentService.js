import { api } from './api';

export const getActiveAssessment = () => api.get('/assessments/active').then(({ data }) => data);
export const startAssessment = () => api.post('/assessments/start').then(({ data }) => data);
export const getAssessment = (sessionId) => api.get(`/assessments/${sessionId}`).then(({ data }) => data);
export const submitResponses = (sessionId, responses) => api.post(`/assessments/${sessionId}/responses`, { responses }).then(({ data }) => data);
export const completeAssessment = (sessionId) => api.post(`/assessments/${sessionId}/complete`).then(({ data }) => data);
export const getResult = (sessionId) => api.get(`/assessments/${sessionId}/result`).then(({ data }) => data);
