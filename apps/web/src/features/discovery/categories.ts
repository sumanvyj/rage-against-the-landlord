import type { Category, TenantIssue } from '@ratl/shared';

// Labels come from the UI dictionary (t.categories).
export const CATEGORY_ICONS: Record<Category, string> = {
  deposits: '$',
  rent: '↑',
  repairs: '⚒',
  'housing-services': '⌂',
  privacy: '⚿',
  harassment: '⚠',
};

export const CATEGORIES = Object.keys(CATEGORY_ICONS) as Category[];

/** Lowercase, accent-insensitive, punctuation-free. Works for CJK too. */
export const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/\p{M}/gu, '') // drop accents: "tiền" → "tien", "depósito" → "deposito"
    .replace(/đ/g, 'd')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/** Every word of the query must appear in the issue's title, summary or keywords. */
export function searchIssues(
  issues: TenantIssue[],
  query: string,
): TenantIssue[] {
  const words = normalize(query).split(' ').filter(Boolean);
  if (words.length === 0) return issues;
  return issues.filter((issue) => {
    const haystack = normalize(
      [
        issue.title,
        issue.shortDescription,
        issue.summary,
        ...issue.keywords,
      ].join(' '),
    );
    return words.every((w) => haystack.includes(w));
  });
}
