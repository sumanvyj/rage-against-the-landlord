import type { Category, TenantIssue } from '@ratl/shared';

export interface Sorted {
  category: Category;
  /** The tenant's own sentences about this. */
  said: string[];
  issues: TenantIssue[];
}

/** Most urgent first. */
const WORDS: [Category, RegExp][] = [
  [
    'harassment',
    /\b(lock(ed|ing)? (me|us) out|lock-?out|chang(ed|ing) (the|my|our) locks?|locks changed|threat|harass|evict|retaliat|shut off|(cut|shut|turned) off (my|our|the) (power|electric\w*|lights|water|gas|heat|utilit\w+)|(cut|shut|turned) (my|our|the) (power|electric\w*|lights|water|gas|heat|utilit\w+) off|cut (my|our|the) (power|electric\w*|lights|water|gas|heat|utilit\w+)|(threw|throw(s|ing)?) (out )?(my|our) (things|stuff|belongings)|yell|discriminat|racist|section 8|voucher|immigration|punish|revenge|getting back at|(after|because) i (complained|asked|reported)|notice to quit|pay or quit|(3|three|30|60).day notice|court papers|unlawful detainer)/i,
  ],
  [
    'repairs',
    /\b(mold|leak|broken?\b|heat(er|ing)?\b|hot water|(cock)?roach|pests?\b|rodents?\b|vermin|infest|rats?\b|mice\b|mouse\b|bed ?bugs?|repair|plumbing|toilet|ceiling|fix\b|fixed\b|not working|doesn'?t work)/i,
  ],
  [
    'privacy',
    /\b(without (notice|asking|knocking|permission|warning)|unannounced|(shows?|showed|showing) up (in|inside|at) (my|our)|us(ed|es|ing) (his|her|their|a) (own )?keys?|privacy|(came|comes|coming|walks?|walked|lets? (himself|herself|themsel\w+)) (in|into|inside)\b|enter(s|ed|ing)?\b)/i,
  ],
  [
    'housing-services',
    /\b(laundry|parking|garage|storage|elevator|washer|dryer|took away|amenit)/i,
  ],
  ['deposits', /\b(deposits?|money back|(move.in|pet|cleaning) fees?)\b/i],
  [
    'rent',
    /\b(more rent|rent (increase|hike|went up|is going up|goes up)|(rais|increas)(e|ed|es|ing) (my |our |the )?rent|late fee)/i,
  ],
];

/** Keywords found; one that's also in the title breaks a tie. */
const count = (text: string, issue: TenantIssue) =>
  issue.keywords
    .map((k) => k.toLowerCase())
    .filter((k) => text.includes(k))
    .reduce((n, k) => n + (issue.title.toLowerCase().includes(k) ? 1.1 : 1), 0);

/** Sorts a complaint, in any order and any words, into the app's categories. */
export function sortComplaint(text: string, issues: TenantIssue[]): Sorted[] {
  const sentences = text
    .replaceAll('’', "'")
    .split(/(?<=[.!?])\s+|\n{2,}/)
    .map((s) => s.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  const lower = text.toLowerCase();
  return WORDS.flatMap(([category, words]) => {
    const said = sentences.filter((s) => words.test(s));
    if (said.length === 0) return [];
    const matches = issues
      .filter((i) => i.category === category)
      .sort((a, b) => count(lower, b) - count(lower, a))
      .slice(0, 3);
    return [{ category, said, issues: matches }];
  });
}
