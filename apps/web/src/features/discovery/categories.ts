import type { Category, TenantIssue } from '@ratl/shared';

export const CATEGORY_INFO: Record<Category, { label: string; icon: string }> =
  {
    deposits: { label: 'Deposits', icon: '$' },
    rent: { label: 'Rent', icon: '↑' },
    repairs: { label: 'Repairs', icon: '⚒' },
    'housing-services': { label: 'Housing services', icon: '⌂' },
    privacy: { label: 'Privacy & entry', icon: '⚿' },
    harassment: { label: 'Harassment & lockouts', icon: '⚠' },
  };

export const CATEGORIES = Object.keys(CATEGORY_INFO) as Category[];

export const JURISDICTION_LABEL = {
  SF: 'San Francisco law',
  CA: 'California law',
} as const;

const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFKD')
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
