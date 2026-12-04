import type { Answers, TenantIssue } from '../types.ts';
import { evaluateConditions, getAnswer, isAnswered } from './conditions.ts';
import { toDayNumber } from './dates.ts';
import { generateActionPlan } from './generateActionPlan.ts';

export interface Timeline {
  /** Positive: days past the deadline. Zero or negative: days still left. */
  daysLate: number;
  /** False while answers that could change the result are still missing. */
  confirmed: boolean;
  events: { date: string; label: string }[];
}

const toIso = (dayNumber: number) =>
  new Date(dayNumber * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

/**
 * Dates the landlord's deadline, using only rules whose catalog entry names
 * one. Missing answers leave it unconfirmed; contradicting ones hide it.
 */
export function buildTimeline(
  issue: TenantIssue,
  answers: Answers,
  today: string,
): Timeline | undefined {
  const { applicability } = generateActionPlan(issue, answers, today);
  if (applicability === 'exception-identified') return undefined;

  for (const rule of issue.eligibilityRules) {
    if (!rule.landlordDeadline) continue;
    const known = rule.conditions.filter((c) =>
      isAnswered(answers, c.questionId),
    );
    if (!evaluateConditions(known, answers, today)) continue;
    const limit = rule.conditions.find((c) =>
      c.operator.startsWith('daysSince'),
    );
    const start = limit && getAnswer(answers, limit.questionId);
    const question = issue.questions.find((q) => q.id === limit?.questionId);
    if (typeof start !== 'string' || typeof limit?.value !== 'number') continue;
    const startDay = toDayNumber(start);
    const todayDay = toDayNumber(today);
    if (startDay === undefined || todayDay === undefined) continue;

    const deadline = startDay + limit.value;
    const daysLate = todayDay - deadline;
    return {
      daysLate,
      confirmed:
        known.length === rule.conditions.length &&
        applicability === 'potentially-applicable',
      events: [
        { date: start, label: question?.label ?? '' },
        { date: toIso(deadline), label: rule.landlordDeadline },
      ],
    };
  }
  return undefined;
}
