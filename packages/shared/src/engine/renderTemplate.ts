import type { Answer, RenderTemplate } from '../types.ts';
import { getAnswer } from './conditions.ts';

const PLACEHOLDER = /\{\{\s*([\w-]+)\s*\}\}/g;

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

function formatAnswer(questionId: string, answer: Answer): string {
  if (typeof answer === 'boolean') return answer ? 'Yes' : 'No';
  if (typeof answer === 'number' && questionId.endsWith('Amount')) {
    return usd.format(answer);
  }
  return String(answer);
}

/**
 * Replaces {{questionId}} with the formatted answer and {{today}} with today.
 * Unresolved or 'unsure' answers render as [Question label] (or [questionId]
 * when no question has that id) so the user can fill them in.
 */
export const renderTemplate: RenderTemplate = (
  template,
  answers,
  questions,
  today,
) =>
  template.replace(PLACEHOLDER, (_match, token: string) => {
    if (token === 'today') return today;
    const answer = getAnswer(answers, token);
    if (answer !== undefined) return formatAnswer(token, answer);
    const question = questions.find((q) => q.id === token);
    return `[${question?.label ?? token}]`;
  });
