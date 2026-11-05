import { clearReminderDismissal } from './activityReminder';

const KEY = 'softskills-completed';
export const WEEKLY_GOAL = 3;

export function loadCompleted() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function addCompleted(entry) {
  const list = [...loadCompleted(), { ...entry, completedAt: new Date().toISOString() }];
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // sem persistência disponível: segue sem salvar
  }
  return list;
}

export function clearCompleted() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignora
  }
  // o aviso dispensado pertence ao usuário que saiu: não deve valer para o próximo
  clearReminderDismissal();
}

function dayKey(date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

function startOfWeek(now) {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); // semana começa na segunda
  return d;
}

export function computeStats(list, now = new Date()) {
  const weekStart = startOfWeek(now);
  const thisWeek = list.filter((i) => new Date(i.completedAt) >= weekStart).length;
  const totalMinutes = list.reduce((sum, i) => sum + (i.duration || 0), 0);

  // sequência: dias consecutivos com atividade, contando de hoje (ou de ontem)
  const days = new Set(list.map((i) => dayKey(new Date(i.completedAt))));
  const cursor = new Date(now);
  cursor.setHours(0, 0, 0, 0);
  if (!days.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return { thisWeek, total: list.length, totalMinutes, streak };
}