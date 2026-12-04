import type { Answer, Question } from '@ratl/shared';

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

export function formatAnswer(question: Question, value: Answer): string {
  if (question.type === 'date') return formatDate(String(value));
  if (question.type === 'number' && typeof value === 'number')
    return value.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
    });
  return String(value);
}
