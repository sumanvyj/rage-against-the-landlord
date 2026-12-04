// Shared contract between the legal catalog (data) and the app (UI + engine).
// Change only by agreement between both workstreams; see PLAN.md.

export type Category =
  | 'deposits'
  | 'rent'
  | 'repairs'
  | 'housing-services'
  | 'privacy'
  | 'harassment';

export type Jurisdiction = 'SF' | 'CA';

/**
 * Languages the app supports: English plus San Francisco's required
 * languages under its Language Access Ordinance.
 */
export const LOCALES = ['en', 'zh-Hant', 'es', 'fil', 'vi'] as const;
export type Locale = (typeof LOCALES)[number];
export type TranslatedLocale = Exclude<Locale, 'en'>;

/** Date answers are ISO 'YYYY-MM-DD' strings. 'unsure' means unanswered. */
export type Answer = string | number | boolean;
export type Answers = Record<string, Answer>;

export const UNSURE = 'unsure';

export interface LegalSource {
  id: string;
  title: string;
  citation: string;
  url: string;
  jurisdiction: Jurisdiction;
  /** 'YYYY-MM-DD' */
  checkedOn: string;
  verifiedBy: 'human' | 'ai-only';
  /** Short verbatim excerpt from the source supporting the claim. */
  quote: string;
}

export interface QuestionOption {
  label: string;
  value: string;
}

export interface Question {
  id: string;
  label: string;
  helpText?: string;
  type: 'text' | 'number' | 'date' | 'boolean' | 'select';
  options?: QuestionOption[];
  required?: boolean;
  allowUnsure?: boolean;
  affectsEligibility?: boolean;
}

export type ConditionOperator =
  | 'eq'
  | 'neq'
  | 'gt'
  | 'gte'
  | 'lt'
  | 'lte'
  | 'answered'
  | 'unanswered'
  | 'daysSinceGt'
  | 'daysSinceLte';

export interface Condition {
  questionId: string;
  operator: ConditionOperator;
  /** For daysSince*: a number of days. Unused for answered/unanswered. */
  value?: Answer;
}

export interface EligibilityRule {
  /** All must hold. */
  conditions: Condition[];
  outcome: 'possible' | 'exception' | 'uncertain';
  explanation: string;
  /**
   * Optional. What the landlord must do within this rule's daysSince* number
   * of days, e.g. "Deadline to return your deposit". Shows a dated timeline.
   */
  landlordDeadline?: string;
}

export interface ActionStep {
  title: string;
  description: string;
  sourceIds: string[];
  /** All must hold for the step to be included. */
  when?: Condition[];
}

export interface Resource {
  title: string;
  description: string;
  url: string;
}

export type Workflow = 'guided' | 'information' | 'urgent';

export interface TenantIssue {
  id: string;
  category: Category;
  jurisdiction: Jurisdiction;
  title: string;
  shortDescription: string;
  summary: string;
  keywords: string[];

  workflow: Workflow;

  eligibility: string[];
  exceptions: string[];
  sources: LegalSource[];

  questions: Question[];
  eligibilityRules: EligibilityRule[];
  actionSteps: ActionStep[];
  evidenceChecklist: string[];

  /** Uses {{questionId}} placeholders; {{today}} is reserved. */
  letterTemplate?: string;
  escalationResources: Resource[];

  /**
   * Optional translations layered over the English fields above. English is
   * always the source of truth; rules and answers never change per language.
   */
  translations?: Partial<Record<TranslatedLocale, IssueTranslation>>;
}

/**
 * A translation of one issue's tenant-facing text. Every field is optional:
 * anything missing falls back to English. Arrays line up by index with the
 * issue's English arrays (`undefined` entries fall back to English).
 */
export interface IssueTranslation {
  /** Legal text is only shown in production once a human has reviewed it. */
  reviewedBy: 'human' | 'ai-only';
  title?: string;
  shortDescription?: string;
  summary?: string;
  /** Extra search terms in this language (English keywords still match). */
  keywords?: string[];
  eligibility?: (string | undefined)[];
  exceptions?: (string | undefined)[];
  evidenceChecklist?: (string | undefined)[];
  /** By question id. Option labels are keyed by option value. */
  questions?: Record<
    string,
    { label?: string; helpText?: string; options?: Record<string, string> }
  >;
  /** Lines up with `eligibilityRules`: translated `explanation`s. */
  ruleExplanations?: (string | undefined)[];
  /** Replaces the `landlordDeadline` of every rule that has one. */
  landlordDeadline?: string;
  actionSteps?: ({ title?: string; description?: string } | undefined)[];
  /**
   * The letter template translated, using the same {{placeholders}}. Shown to
   * the tenant as a read-only copy; the letter they send stays in English.
   */
  letterTemplate?: string;
}

export type Applicability =
  | 'potentially-applicable'
  | 'exception-identified'
  | 'needs-more-information'
  | 'seek-legal-help';

export interface ActionPlan {
  applicability: Applicability;

  explanation: string[];
  steps: ActionStep[];
  evidenceChecklist: string[];
  letter?: string;
  escalationResources: Resource[];
  sources: LegalSource[];
}

export type GenerateActionPlan = (
  issue: TenantIssue,
  answers: Answers,
  /** 'YYYY-MM-DD', local calendar date */
  today: string,
) => ActionPlan;

export type RenderTemplate = (
  template: string,
  answers: Answers,
  questions: Question[],
  today: string,
) => string;
