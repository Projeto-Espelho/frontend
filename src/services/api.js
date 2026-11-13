import axios from 'axios';

const TOKEN_KEY = 'softskills-access-token';

export function getToken() {
  return sessionStorage.getItem(TOKEN_KEY) || localStorage.getItem(TOKEN_KEY);
}

export function clearToken() {
  sessionStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(TOKEN_KEY);
}

export function storeToken(token, remember) {
  clearToken();
  (remember ? localStorage : sessionStorage).setItem(TOKEN_KEY, token);
}

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use((response) => response, (error) => {
  if (error.response?.status === 401 && !error.config?.url?.startsWith('/auth/') && error.config?.headers?.Authorization === `Bearer ${getToken()}`) {
    clearToken();
    window.dispatchEvent(new Event('softskills-auth-expired'));
  }
  return Promise.reject(error);
});

export function apiErrorMessage(error) {
  if (!error.response) return 'Não foi possível conectar à API. Verifique sua conexão e tente novamente.';
  const status = error.response.status;
  const detail = error.response.data?.detail;
  const unavailableAssessment = 'O questionário desta avaliação não é compatível com a versão atual. Se o erro continuar ao recomeçar, o responsável pelo ambiente precisa verificar a configuração.';
  const messages = {
    'Invalid email or password': 'E-mail ou senha incorretos.',
    'Email already registered': 'Este e-mail já está cadastrado.',
    'No published assessment available': 'Nenhuma avaliação está disponível no momento.',
    'Assessment is not the official version; run the official seed on a clean database': unavailableAssessment,
    'Official assessment requires exactly the 27 official questions': unavailableAssessment,
    'Official assessment questions must be active and required': unavailableAssessment,
    'Official assessment questions require exactly four options with values 0..3': unavailableAssessment,
    'Official assessment requires exactly one competency per question': unavailableAssessment,
    'Invalid Official assessment competency association, weight or reverse scoring': unavailableAssessment,
    'Official assessment requires three questions for each of the nine competencies': unavailableAssessment,
    'Result does not match the official assessment': 'Este resultado pertence a uma avaliação incompatível com a versão atual. Faça uma nova avaliação.',
    'All 27 required questions must be answered': 'Responda todas as perguntas obrigatórias.',
    'Assessment session is not in progress': 'Esta avaliação já foi encerrada. Atualize a página para consultar o resultado.',
    'Complete earlier required steps first': 'Conclua as etapas obrigatórias anteriores antes de continuar.',
    'Step dependencies have not been satisfied': 'Esta etapa ainda não está disponível. Atualize a atividade.',
    'Completed steps cannot be changed; start another practice': 'Esta resposta já foi salva e não pode ser alterada. Atualize a atividade.',
    'Activity attempt is already closed': 'Esta tentativa já foi encerrada. Atualize para consultar seu estado.',
    'Abandoned attempts cannot be reopened': 'Esta tentativa foi abandonada e não pode ser reaberta.',
    'Complete all required steps before finishing': 'Conclua todas as etapas obrigatórias antes de finalizar.',
    'Activity is no longer active': 'Esta atividade não está mais disponível para iniciar.',
  };
  if (typeof detail === 'string' && messages[detail]) return messages[detail];
  if (status === 401) return 'Sua sessão expirou. Entre novamente.';
  if (status === 404) return 'Este recurso não foi encontrado ou não está disponível para sua conta.';
  if (status === 409) return 'A ação não é permitida no estado atual. Atualize os dados e tente novamente.';
  if (status === 400 || status === 422) return 'Confira os campos e as opções selecionadas antes de enviar novamente.';
  return 'Não foi possível concluir esta ação. Tente novamente em instantes.';
}
