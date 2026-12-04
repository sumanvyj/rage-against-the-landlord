import { describe, expect, it } from 'vitest';
import { fixtureIssues, fixturePlans } from './fixtures.ts';
import { validateIssues } from './validate.ts';

describe('fixtures', () => {
  it('pass catalog validation', () => {
    expect(validateIssues(fixtureIssues)).toEqual([]);
  });

  it('cover every workflow and question type', () => {
    expect(new Set(fixtureIssues.map((i) => i.workflow))).toEqual(
      new Set(['guided', 'information', 'urgent']),
    );
    const types = new Set(
      fixtureIssues.flatMap((i) => i.questions.map((q) => q.type)),
    );
    expect(types).toEqual(
      new Set(['text', 'number', 'date', 'boolean', 'select']),
    );
  });

  it('have a plan for every applicability state', () => {
    for (const [state, plan] of Object.entries(fixturePlans))
      expect(plan.applicability).toBe(state);
  });
});

describe('validateIssues', () => {
  it('reports broken references', () => {
    const [issue] = fixtureIssues;
    const broken = {
      ...issue!,
      letterTemplate: 'Hi {{nope}}',
      actionSteps: [{ title: 't', description: 'd', sourceIds: ['missing'] }],
    };
    const errors = validateIssues([broken, broken]);
    expect(errors).toContain(`issue "${issue!.id}": duplicate issue id`);
    expect(errors.some((e) => e.includes('"{{nope}}"'))).toBe(true);
    expect(errors.some((e) => e.includes('unknown source "missing"'))).toBe(
      true,
    );
  });
});

describe('validateIssues translations', () => {
  it('reports broken translation references', () => {
    const broken = {
      ...fixtureIssues[0]!,
      translations: {
        es: {
          reviewedBy: 'ai-only' as const,
          eligibility: ['a', 'b', 'c', 'd'],
          questions: {
            nope: { label: 'x' },
            depositAppliedToRent: { options: { maybe: 'Quizás' } },
          },
          letterTemplate: 'Hola {{missing}}',
        },
      },
    };
    const errors = validateIssues([broken]);
    expect(errors.some((e) => e.includes('eligibility has more'))).toBe(true);
    expect(errors.some((e) => e.includes('unknown question "nope"'))).toBe(
      true,
    );
    expect(errors.some((e) => e.includes('no option "maybe"'))).toBe(true);
    expect(errors.some((e) => e.includes('"{{missing}}"'))).toBe(true);
  });
});
