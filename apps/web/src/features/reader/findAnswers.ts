import type { Answer, Question } from '@ratl/shared';
import { todayLocal } from '../../lib/routing.ts';

export interface Found {
  questionId: string;
  value: Answer;
}

const MONTH_NAMES = 'jan feb mar apr may jun jul aug sep oct nov dec'.split(
  ' ',
);
const MONTHS =
  'jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?';
const DATE = new RegExp(
  `\\b(?:(${MONTHS})\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?(?:,?\\s+(\\d{4}))?|(\\d{1,2})/(\\d{1,2})/(\\d{4})|(\\d{4})-(\\d{2})-(\\d{2}))\\b`,
  'gi',
);
const MONEY = /\$\s?(\d[\d,]*(?:\.\d{2})?)/g;

const STOP = new Set(
  'the and you your did was were date amount total have has any from for with paid that this are dollars'.split(
    ' ',
  ),
);

/** Words landlords use for the same thing. */
const SYNONYMS: Record<string, string[]> = {
  moved: ['move-out', 'moved out', 'vacated', 'vacate', 'surrendered'],
  deposit: ['deposit'],
  returned: ['refund', 'returning', 'enclosed'],
  refund: ['returned', 'returning', 'enclosed'],
};

interface Match {
  value: Answer;
  start: number;
  end: number;
}

const pad = (n: number) => String(n).padStart(2, '0');

function findDates(text: string, today: string): Match[] {
  return [...text.matchAll(DATE)].flatMap((m) => {
    const month = m[1]
      ? MONTH_NAMES.indexOf(m[1].slice(0, 3).toLowerCase()) + 1
      : Number(m[4] ?? m[8]);
    const day = Number(m[2] ?? m[5] ?? m[9]);
    if (month < 1 || month > 12 || day < 1 || day > 31) return [];
    const monthDay = `${pad(month)}-${pad(day)}`;
    // No year written: the most recent one that isn't in the future.
    const thisYear = Number(today.slice(0, 4));
    const year =
      m[3] ??
      m[6] ??
      m[7] ??
      (monthDay > today.slice(5) ? thisYear - 1 : thisYear);
    const value = `${year}-${monthDay}`;
    return [{ value, start: m.index, end: m.index + m[0].length }];
  });
}

function findMoney(text: string): Match[] {
  return [...text.matchAll(MONEY)].map((m) => ({
    value: Number((m[1] ?? '').replaceAll(',', '')),
    start: m.index,
    end: m.index + m[0].length,
  }));
}

function keywords(question: Question): string[] {
  const words = question.label
    .toLowerCase()
    .split(/[^a-z-]+/)
    .filter((w) => w.length > 2 && !STOP.has(w));
  return [...new Set(words.flatMap((w) => [w, ...(SYNONYMS[w] ?? [])]))];
}

/** Closer keywords score higher. 0 means the number has nothing to do with the question. */
function score(text: string, matches: Match[], i: number, words: string[]) {
  const match = matches[i]!;
  const from = Math.max(matches[i - 1]?.end ?? 0, match.start - 90);
  const before = text.slice(from, match.start).toLowerCase();
  // A new sentence is a new topic.
  const sentence = before.split(/[.;!?]\s/).at(-1) ?? '';
  const after = (
    text.slice(match.end, match.end + 30).split(/[.;!?\n$]/)[0] ?? ''
  ).toLowerCase();
  let best = 0;
  for (const word of words) {
    const at = sentence.lastIndexOf(word);
    if (at >= 0) best = Math.max(best, 1 / (1 + (sentence.length - at) / 30));
    const next = after.indexOf(word);
    if (next >= 0) best = Math.max(best, 0.8 / (1 + next / 30));
  }
  return best;
}

function findText(text: string, question: Question): string | undefined {
  const name = "([A-Z][A-Za-z.'-]+(?:[ ]+[A-Z][A-Za-z.'&-]+){0,4})";
  if (question.id === 'tenantName') {
    return text.match(
      new RegExp(`Dear\\s+(?:Mr\\.|Ms\\.|Mrs\\.|Mx\\.)?\\s*${name}\\s*[,:]`),
    )?.[1];
  }
  if (question.id === 'landlordName') {
    return text.match(
      new RegExp(
        `(?:Sincerely|Regards|Best regards|Thank you|Yours truly),?\\s*\\n+\\s*${name}`,
      ),
    )?.[1];
  }
  if (question.id === 'unitAddress') {
    return text.match(
      /\b\d{1,5} (?:[A-Z0-9][A-Za-z0-9]*\.? ){1,4}(?:Street|St|Avenue|Ave|Boulevard|Blvd|Road|Rd|Drive|Dr|Lane|Ln|Way|Court|Ct|Place|Pl|Terrace)\b\.?(?:,? (?:Apt|Apartment|Unit|Suite|#)\.? ?#?[A-Za-z0-9]+)?/,
    )?.[0];
  }
  return undefined;
}

/**
 * Finds answers in the text of a landlord's letter. Only copies facts that are
 * written in the letter; yes/no questions are always left to the tenant.
 */
export function findAnswers(
  text: string,
  questions: Question[],
  today = todayLocal(),
): Found[] {
  const dates = findDates(text, today);
  const money = findMoney(text);
  return questions.flatMap((question): Found[] => {
    const { id: questionId } = question;
    if (question.type === 'text') {
      const value = findText(text, question);
      return value ? [{ questionId, value }] : [];
    }
    if (question.type !== 'date' && question.type !== 'number') return [];
    if (question.type === 'number' && !/amount/i.test(questionId)) return [];
    const matches = question.type === 'date' ? dates : money;
    const words = keywords(question);
    let best: Match | undefined;
    let bestScore = 0.25;
    matches.forEach((match, i) => {
      const s = score(text, matches, i, words);
      if (s > bestScore) [best, bestScore] = [match, s];
    });
    return best ? [{ questionId, value: best.value }] : [];
  });
}
