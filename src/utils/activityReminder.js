const DISMISSED_KEY = 'softskills-reminder-dismissed';
const INACTIVITY_DAYS = 3;

function getDayKey(date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

export function shouldShowActivityReminder(
  activities,
  now = new Date()
) {
  if (!Array.isArray(activities) || activities.length === 0) {
    return false;
  }

  const validDates = activities
    .map((activity) => new Date(activity.completedAt))
    .filter((date) => !Number.isNaN(date.getTime()));

  if (validDates.length === 0) return false;

  const lastActivity = new Date(
    Math.max(...validDates.map((date) => date.getTime()))
  );

  const daysInactive =
    now.getTime() - lastActivity.getTime();

  const threeDays = INACTIVITY_DAYS * 24 * 60 * 60 * 1000;

  if (daysInactive < threeDays) return false;

  try {
    const dismissedDay = localStorage.getItem(DISMISSED_KEY);

    if (dismissedDay === getDayKey(now)) {
      return false;
    }
  } catch {
    // Se não houver armazenamento, o lembrete continua funcionando.
  }

  return true;
}

export function clearReminderDismissal() {
  try {
    localStorage.removeItem(DISMISSED_KEY);
  } catch {
    // ignora
  }
}

export function dismissActivityReminder(now = new Date()) {
  try {
    localStorage.setItem(DISMISSED_KEY, getDayKey(now));
  } catch {
    // Continua funcionando mesmo sem persistência.
  }
}