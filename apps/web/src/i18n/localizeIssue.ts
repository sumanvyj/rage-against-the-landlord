import {
  missingInfoExplanation,
  NO_MATCH_EXPLANATION,
  UNSURE,
  URGENT_EXPLANATION,
  type Answers,
  type IssueTranslation,
  type Locale,
  type TenantIssue,
} from '@ratl/shared';
import type { Messages } from './messages/en.ts';

/**
 * - `source`: the issue is shown in its original English (locale is 'en').
 * - `translated`: a human-reviewed translation is shown.
 * - `unreviewed`: a machine translation is shown, with a warning.
 * - `english-fallback`: no usable translation; English is shown instead.
 */
export type ContentStatus =
  'source' | 'translated' | 'unreviewed' | 'english-fallback';

export interface LocalizedIssue {
  issue: TenantIssue;
  status: ContentStatus;
  /** The translation in use, if any. */
  translation?: IssueTranslation;
}

const pick = (
  translated: (string | undefined)[] | undefined,
  english: string[],
): string[] => english.map((text, i) => translated?.[i] ?? text);

/**
 * Lays a translation over an issue's tenant-facing text. Ids, rules and
 * structure are unchanged, so answers work in every language.
 * Unreviewed translations are used only when `allowUnreviewed` is true.
 */
export function localizeIssue(
  issue: TenantIssue,
  locale: Locale,
  allowUnreviewed: boolean,
): LocalizedIssue {
  if (locale === 'en') return { issue, status: 'source' };

  const tr = issue.translations?.[locale];
  if (!tr || (tr.reviewedBy !== 'human' && !allowUnreviewed))
    return { issue, status: 'english-fallback' };

  const localized: TenantIssue = {
    ...issue,
    title: tr.title ?? issue.title,
    shortDescription: tr.shortDescription ?? issue.shortDescription,
    summary: tr.summary ?? issue.summary,
    // Search matches both languages.
    keywords: [...(tr.keywords ?? []), ...issue.keywords, issue.title],
    eligibility: pick(tr.eligibility, issue.eligibility),
    exceptions: pick(tr.exceptions, issue.exceptions),
    evidenceChecklist: pick(tr.evidenceChecklist, issue.evidenceChecklist),
    questions: issue.questions.map((q) => {
      const qt = tr.questions?.[q.id];
      if (!qt) return q;
      return {
        ...q,
        label: qt.label ?? q.label,
        helpText: qt.helpText ?? q.helpText,
        options: q.options?.map((o) => ({
          ...o,
          label: qt.options?.[o.value] ?? o.label,
        })),
      };
    }),
    eligibilityRules: issue.eligibilityRules.map((rule, i) => ({
      ...rule,
      explanation: tr.ruleExplanations?.[i] ?? rule.explanation,
      landlordDeadline:
        rule.landlordDeadline && (tr.landlordDeadline ?? rule.landlordDeadline),
    })),
    actionSteps: issue.actionSteps.map((step, i) => ({
      ...step,
      title: tr.actionSteps?.[i]?.title ?? step.title,
      description: tr.actionSteps?.[i]?.description ?? step.description,
    })),
    letterTemplate: tr.letterTemplate ?? issue.letterTemplate,
  };

  return {
    issue: localized,
    status: tr.reviewedBy === 'human' ? 'translated' : 'unreviewed',
    translation: tr,
  };
}

/**
 * The engine writes a few fixed English sentences; swap in the UI language.
 * Rule explanations are already translated by localizeIssue.
 */
export function localizeExplanation(
  line: string,
  issue: TenantIssue,
  answers: Answers,
  t: Messages,
): string {
  if (line === URGENT_EXPLANATION) return t.engine.urgent;
  if (line === NO_MATCH_EXPLANATION) return t.engine.noMatch;
  const missing = issue.questions
    .filter(
      (q) =>
        q.affectsEligibility &&
        (answers[q.id] === undefined || answers[q.id] === UNSURE),
    )
    .map((q) => q.label);
  if (missing.length > 0 && line === missingInfoExplanation(missing))
    return t.engine.missingInfo(missing);
  return line;
}
