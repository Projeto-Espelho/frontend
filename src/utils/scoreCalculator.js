import { COMPETENCIES, LEVELS } from '../data/competencies';
import { QUESTIONS } from '../data/questions';

const MIN_SCORE = 1;
const MAX_SCORE = 5;
export const INVERTED_FACTORS = ['neuroticismo'];

export function calculateResults(answers) {
  const totals = {};

  Object.keys(COMPETENCIES).forEach((key) => {
    totals[key] = { earned: 0, possible: 0 };
  });

  QUESTIONS.forEach((question) => {
    const selectedId = answers[question.id];
    const bucket = totals[question.factor];
    bucket.possible += MAX_SCORE;

    if (selectedId) {
      const option = question.options.find((o) => o.id === selectedId);
      if (option) {
        const score = question.reverse
          ? MAX_SCORE + MIN_SCORE - option.score
          : option.score;
        bucket.earned += score;
      }
    }
  });

  return Object.keys(totals).map((key) => {
    const { earned, possible } = totals[key];
    const minimum = possible / MAX_SCORE;
    const range = possible - minimum;
    const rawPercent = range > 0
      ? Math.round(((earned - minimum) / range) * 100)
      : 0;
    const clamped = Math.min(100, Math.max(0, rawPercent));
    // Neuroticismo alto é o lado negativo do fator: invertemos para que, em todas as
    // barras, quanto maior o percentual, melhor (estabilidade emocional).
    const percent = INVERTED_FACTORS.includes(key) ? 100 - clamped : clamped;
    const level = [...LEVELS].reverse().find((l) => percent >= l.min);

    return {
      ...COMPETENCIES[key],
      percent,
      level: level.level,
      levelLabel: level.label,
    };
  });
}

export function findFocusCompetency(results) {
  return results.reduce((lowest, current) =>
    current.percent < lowest.percent ? current : lowest
  );
}