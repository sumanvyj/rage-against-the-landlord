import type { Answer, Answers, Condition } from '../types.ts';
import { UNSURE } from '../types.ts';
import { daysBetween } from './dates.ts';

/** Returns the answer, or undefined if it is missing or 'unsure'. */
export function getAnswer(
  answers: Answers,
  questionId: string,
): Answer | undefined {
  if (!Object.hasOwn(answers, questionId)) return undefined;
  const value = answers[questionId];
  if (value === undefined || value === UNSURE) return undefined;
  return value;
}

export function isAnswered(answers: Answers, questionId: string): boolean {
  return getAnswer(answers, questionId) !== undefined;
}

function compare(a: Answer, b: Answer): number | undefined {
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  if (typeof a === 'string' && typeof b === 'string') {
    return a < b ? -1 : a > b ? 1 : 0;
  }
  return undefined;
}

/**
 * Evaluates one condition. A condition on an unanswered question is false,
 * except for the 'unanswered' operator. Unknown is never treated as false.
 */
export function evaluateCondition(
  condition: Condition,
  answers: Answers,
  today: string,
): boolean {
  const answer = getAnswer(answers, condition.questionId);
  if (condition.operator === 'unanswered') return answer === undefined;
  if (answer === undefined) return false;

  const { value } = condition;
  switch (condition.operator) {
    case 'answered':
      return true;
    case 'eq':
      return value !== undefined && answer === value;
    case 'neq':
      return value !== undefined && answer !== value;
    case 'gt':
    case 'gte':
    case 'lt':
    case 'lte': {
      if (value === undefined) return false;
      const diff = compare(answer, value);
      if (diff === undefined) return false;
      if (condition.operator === 'gt') return diff > 0;
      if (condition.operator === 'gte') return diff >= 0;
      if (condition.operator === 'lt') return diff < 0;
      return diff <= 0;
    }
    case 'daysSinceGt':
    case 'daysSinceLte': {
      if (typeof answer !== 'string' || typeof value !== 'number') return false;
      const days = daysBetween(answer, today);
      if (days === undefined) return false;
      return condition.operator === 'daysSinceGt'
        ? days > value
        : days <= value;
    }
  }
}

/** All conditions must hold. An empty list holds. */
export function evaluateConditions(
  conditions: Condition[],
  answers: Answers,
  today: string,
): boolean {
  return conditions.every((c) => evaluateCondition(c, answers, today));
}
