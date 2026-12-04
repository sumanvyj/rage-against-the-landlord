import type { Answer, Question } from '@ratl/shared';

/** Formats in the reader's language; `locale` is a BCP 47 tag like 'es'. */
export const formatDate = (iso: string, locale = 'en-US') =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString(locale, {
    timeZone: 'UTC',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

export function formatAnswer(
  question: Question,
  value: Answer,
  locale = 'en-US',
): string {
  if (question.type === 'date') return formatDate(String(value), locale);
  if (question.type === 'number' && typeof value === 'number')
    return value.toLocaleString(locale, {
      style: 'currency',
      currency: 'USD',
    });
  return String(value);
}
