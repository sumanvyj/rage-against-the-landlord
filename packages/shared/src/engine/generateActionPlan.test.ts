import { describe, expect, it } from 'vitest';
import {
  fixtureAnswers,
  fixtureGuidedIssue,
  fixtureGuidedServicesIssue,
  fixtureInfoIssue,
  fixturePlans,
  fixtureUrgentIssue,
} from '../fixtures.ts';
import type { Answers, TenantIssue } from '../types.ts';
import { UNSURE } from '../types.ts';
import { generateActionPlan } from './index.ts';

const TODAY = '2026-02-01';
const titles = (issue: TenantIssue, answers: Answers, today = TODAY) =>
  generateActionPlan(issue, answers, today).steps.map((s) => s.title);

describe('generateActionPlan', () => {
  it('positive signals: deadline passed with nothing received', () => {
    const plan = generateActionPlan(fixtureGuidedIssue, fixtureAnswers, TODAY);
    expect(plan.applicability).toBe('potentially-applicable');
    expect(plan.explanation).toEqual(
      fixturePlans['potentially-applicable'].explanation,
    );
    expect(plan.steps).toEqual(fixturePlans['potentially-applicable'].steps);
    expect(plan.evidenceChecklist).toEqual(
      fixtureGuidedIssue.evidenceChecklist,
    );
    expect(plan.escalationResources).toEqual(
      fixtureGuidedIssue.escalationResources,
    );
    expect(plan.sources).toEqual(fixtureGuidedIssue.sources);
  });

  it('renders the letter exactly as in the potentially-applicable fixture plan', () => {
    expect(
      generateActionPlan(fixtureGuidedIssue, fixtureAnswers, TODAY).letter,
    ).toBe(fixturePlans['potentially-applicable'].letter);
  });

  it('known exception wins over positive signals and suppresses the letter', () => {
    const plan = generateActionPlan(
      fixtureGuidedIssue,
      { ...fixtureAnswers, depositAppliedToRent: 'yes' },
      TODAY,
    );
    expect(plan.applicability).toBe('exception-identified');
    expect(plan.explanation).toEqual([
      'Fixture: the deposit was applied to rent by agreement.',
    ]);
    expect(plan.letter).toBeUndefined();
  });

  it('exception wins even when eligibility info is missing', () => {
    const { moveOutDate: _omit, ...rest } = fixtureAnswers;
    const plan = generateActionPlan(
      fixtureGuidedIssue,
      { ...rest, depositAppliedToRent: 'yes' },
      TODAY,
    );
    expect(plan.applicability).toBe('exception-identified');
  });

  it('missing eligibility info gives needs-more-information with labels', () => {
    const { moveOutDate: _omit, ...rest } = fixtureAnswers;
    const plan = generateActionPlan(fixtureGuidedIssue, rest, TODAY);
    expect(plan.applicability).toBe('needs-more-information');
    expect(plan.explanation.join(' ')).toContain(
      'Date you moved out and returned keys',
    );
    expect(plan.letter).toBeDefined();
  });

  it("treats 'unsure' as unanswered", () => {
    const plan = generateActionPlan(
      fixtureGuidedIssue,
      { ...fixtureAnswers, receivedAnything: UNSURE },
      TODAY,
    );
    expect(plan.applicability).toBe('needs-more-information');
    expect(plan.explanation.join(' ')).toContain(
      'Have you received a refund or itemized statement?',
    );
    expect(
      titles(fixtureGuidedIssue, {
        ...fixtureAnswers,
        receivedAnything: UNSURE,
      }),
    ).toEqual(['Gather your records']);
  });

  it('false answers count as answered', () => {
    const plan = generateActionPlan(
      fixtureGuidedServicesIssue,
      { notifiedLandlord: false },
      TODAY,
    );
    expect(plan.applicability).toBe('potentially-applicable');
    expect(
      generateActionPlan(fixtureGuidedServicesIssue, {}, TODAY).applicability,
    ).toBe('needs-more-information');
  });

  it('zero answers count as answered and compare numerically', () => {
    const issue: TenantIssue = {
      ...fixtureInfoIssue,
      workflow: 'guided',
      questions: [
        {
          id: 'rentAmount',
          label: 'Rent amount',
          type: 'number',
          affectsEligibility: true,
        },
      ],
      eligibilityRules: [
        {
          conditions: [{ questionId: 'rentAmount', operator: 'lte', value: 0 }],
          outcome: 'possible',
          explanation: 'zero rent',
        },
      ],
      letterTemplate: 'Rent: {{rentAmount}}',
    };
    const plan = generateActionPlan(issue, { rentAmount: 0 }, TODAY);
    expect(plan.applicability).toBe('potentially-applicable');
    expect(plan.explanation).toEqual(['zero rent']);
    expect(plan.letter).toBe('Rent: $0.00');
  });

  it('nothing matched gives needs-more-information, never applicable', () => {
    const plan = generateActionPlan(
      fixtureGuidedIssue,
      { ...fixtureAnswers, receivedAnything: true },
      TODAY,
    );
    expect(plan.applicability).toBe('needs-more-information');
    expect(plan.explanation.length).toBeGreaterThan(0);
  });

  it('issue with no rules is not treated as applicable', () => {
    const plan = generateActionPlan(fixtureInfoIssue, {}, TODAY);
    expect(plan.applicability).toBe('needs-more-information');
    expect(plan.steps).toEqual(fixtureInfoIssue.actionSteps);
    expect(plan.letter).toBeUndefined();
  });

  describe('exact date boundary (moved out 2026-01-01, rule is >21 days)', () => {
    it('21 days: deadline not passed', () => {
      const plan = generateActionPlan(
        fixtureGuidedIssue,
        fixtureAnswers,
        '2026-01-22',
      );
      expect(plan.applicability).toBe('needs-more-information');
      expect(plan.explanation).toContain(
        'Fixture: the deadline has not passed yet.',
      );
      expect(plan.steps.map((s) => s.title)).toEqual([
        'Gather your records',
        'Wait for the deadline',
      ]);
    });

    it('22 days: deadline passed', () => {
      const plan = generateActionPlan(
        fixtureGuidedIssue,
        fixtureAnswers,
        '2026-01-23',
      );
      expect(plan.applicability).toBe('potentially-applicable');
      expect(plan.steps.map((s) => s.title)).toEqual([
        'Gather your records',
        'Send a request letter',
      ]);
    });

    it('counts calendar days across a DST change and month ends', () => {
      // 2026-03-08 is a US DST change; 22 days after 2026-02-20 is 2026-03-14.
      const answers = { ...fixtureAnswers, moveOutDate: '2026-02-20' };
      expect(
        generateActionPlan(fixtureGuidedIssue, answers, '2026-03-13')
          .applicability,
      ).toBe('needs-more-information');
      expect(
        generateActionPlan(fixtureGuidedIssue, answers, '2026-03-14')
          .applicability,
      ).toBe('potentially-applicable');
    });

    it('invalid dates never satisfy date rules', () => {
      const answers = { ...fixtureAnswers, moveOutDate: '2026-02-30' };
      expect(titles(fixtureGuidedIssue, answers)).toEqual([
        'Gather your records',
      ]);
    });
  });

  it('conditional steps are included only when all conditions hold', () => {
    expect(titles(fixtureGuidedIssue, fixtureAnswers)).toEqual([
      'Gather your records',
      'Send a request letter',
    ]);
    expect(
      titles(fixtureGuidedIssue, { ...fixtureAnswers, receivedAnything: true }),
    ).toEqual(['Gather your records']);
    expect(titles(fixtureGuidedIssue, {})).toEqual(['Gather your records']);
  });

  it('urgent workflows always route to legal help with no letter', () => {
    const plan = generateActionPlan(fixtureUrgentIssue, {}, TODAY);
    expect(plan.applicability).toBe('seek-legal-help');
    expect(plan.steps).toEqual(fixtureUrgentIssue.actionSteps);
    expect(plan.escalationResources).toEqual(
      fixtureUrgentIssue.escalationResources,
    );
    expect(plan.explanation.length).toBeGreaterThan(0);

    const urgentGuided: TenantIssue = {
      ...fixtureGuidedIssue,
      workflow: 'urgent',
    };
    const urgentPlan = generateActionPlan(urgentGuided, fixtureAnswers, TODAY);
    expect(urgentPlan.applicability).toBe('seek-legal-help');
    expect(urgentPlan.letter).toBeUndefined();
  });

  it('is deterministic', () => {
    expect(
      generateActionPlan(fixtureGuidedIssue, fixtureAnswers, TODAY),
    ).toEqual(generateActionPlan(fixtureGuidedIssue, fixtureAnswers, TODAY));
  });
});
