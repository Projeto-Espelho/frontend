import { COMPETENCIES, LEVELS } from '../data/competencies';
import { QUESTIONS } from '../data/questions';

const MAX_SCORE = 3;

export function calculateResults(answers) {
  const totals = {};

  Object.keys(COMPETENCIES).forEach((key) => {
    totals[key] = { earned: 0, possible: 0 };
  });

  QUESTIONS.forEach((question) => {
    const selectedId = answers[question.id];
    const bucket = totals[question.competency];
    bucket.possible += MAX_SCORE;

    if (selectedId) {
      const option = question.options.find((o) => o.id === selectedId);
      bucket.earned += option ? option.score : 0;
    }
  });

  return Object.keys(totals).map((key) => {
    const { earned, possible } = totals[key];
    const percent = possible > 0 ? Math.round((earned / possible) * 100) : 0;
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