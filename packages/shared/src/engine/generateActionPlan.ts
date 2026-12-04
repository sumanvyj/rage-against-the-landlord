import type {
  ActionPlan,
  Applicability,
  EligibilityRule,
  GenerateActionPlan,
  TenantIssue,
} from '../types.ts';
import { evaluateConditions, isAnswered } from './conditions.ts';
import { renderTemplate } from './renderTemplate.ts';

export const URGENT_EXPLANATION =
  'This situation may need qualified legal help right away. Contact one of the resources below as soon as you can.';
export const NO_MATCH_EXPLANATION =
  'Based on your answers, we could not confirm that this protection applies. A tenant counselor can help you check your situation.';

export function missingInfoExplanation(labels: string[]): string {
  return `We need more information to tell whether this protection applies. Please answer: ${labels.join('; ')}.`;
}

const LETTER_STATES: ReadonlySet<Applicability> = new Set([
  'potentially-applicable',
  'needs-more-information',
]);

function decide(
  issue: TenantIssue,
  matched: EligibilityRule[],
  missingLabels: string[],
): { applicability: Applicability; explanation: string[] } {
  const explain = (outcomes: EligibilityRule['outcome'][]) =>
    matched
      .filter((r) => outcomes.includes(r.outcome))
      .map((r) => r.explanation);

  if (issue.workflow === 'urgent') {
    return {
      applicability: 'seek-legal-help',
      explanation: [URGENT_EXPLANATION],
    };
  }
  if (matched.some((r) => r.outcome === 'exception')) {
    return {
      applicability: 'exception-identified',
      explanation: explain(['exception']),
    };
  }
  if (missingLabels.length > 0) {
    return {
      applicability: 'needs-more-information',
      explanation: [
        ...explain(['uncertain']),
        missingInfoExplanation(missingLabels),
      ],
    };
  }
  if (matched.some((r) => r.outcome === 'possible')) {
    return {
      applicability: 'potentially-applicable',
      explanation: explain(['possible', 'uncertain']),
    };
  }
  return {
    applicability: 'needs-more-information',
    explanation: [...explain(['uncertain']), NO_MATCH_EXPLANATION],
  };
}

/** Deterministic action plan from catalog data and answers. No issue-specific logic. */
export const generateActionPlan: GenerateActionPlan = (
  issue,
  answers,
  today,
) => {
  const matched = issue.eligibilityRules.filter((rule) =>
    evaluateConditions(rule.conditions, answers, today),
  );
  const missingLabels = issue.questions
    .filter((q) => q.affectsEligibility && !isAnswered(answers, q.id))
    .map((q) => q.label);

  const { applicability, explanation } = decide(issue, matched, missingLabels);

  const steps = issue.actionSteps.filter((step) =>
    evaluateConditions(step.when ?? [], answers, today),
  );

  const plan: ActionPlan = {
    applicability,
    explanation,
    steps,
    evidenceChecklist: issue.evidenceChecklist,
    escalationResources: issue.escalationResources,
    sources: issue.sources,
  };
  if (issue.letterTemplate !== undefined && LETTER_STATES.has(applicability)) {
    plan.letter = renderTemplate(
      issue.letterTemplate,
      answers,
      issue.questions,
      today,
    );
  }
  return plan;
};
