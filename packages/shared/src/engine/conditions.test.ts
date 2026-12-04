import { describe, expect, it } from 'vitest';
import type { Answers, Condition } from '../types.ts';
import { UNSURE } from '../types.ts';
import { evaluateCondition } from './conditions.ts';

const TODAY = '2026-02-01';
const check = (
  condition: Condition,
  answers: Record<string, string | number | boolean>,
) => evaluateCondition(condition, answers, TODAY);

describe('evaluateCondition', () => {
  it('conditions on unanswered questions are false, except unanswered', () => {
    for (const answers of [{}, { q: UNSURE }] as Answers[]) {
      expect(
        check({ questionId: 'q', operator: 'eq', value: false }, answers),
      ).toBe(false);
      expect(
        check({ questionId: 'q', operator: 'neq', value: 'x' }, answers),
      ).toBe(false);
      expect(
        check({ questionId: 'q', operator: 'lte', value: 0 }, answers),
      ).toBe(false);
      expect(check({ questionId: 'q', operator: 'answered' }, answers)).toBe(
        false,
      );
      expect(check({ questionId: 'q', operator: 'unanswered' }, answers)).toBe(
        true,
      );
    }
  });

  it('false and 0 are answered values', () => {
    expect(
      check({ questionId: 'q', operator: 'eq', value: false }, { q: false }),
    ).toBe(true);
    expect(check({ questionId: 'q', operator: 'answered' }, { q: 0 })).toBe(
      true,
    );
    expect(
      check({ questionId: 'q', operator: 'unanswered' }, { q: false }),
    ).toBe(false);
    expect(check({ questionId: 'q', operator: 'eq', value: 0 }, { q: 0 })).toBe(
      true,
    );
  });

  it('numeric comparisons', () => {
    expect(check({ questionId: 'q', operator: 'gt', value: 0 }, { q: 1 })).toBe(
      true,
    );
    expect(
      check({ questionId: 'q', operator: 'gte', value: 1 }, { q: 1 }),
    ).toBe(true);
    expect(check({ questionId: 'q', operator: 'lt', value: 1 }, { q: 1 })).toBe(
      false,
    );
    expect(
      check({ questionId: 'q', operator: 'lte', value: 1 }, { q: 1 }),
    ).toBe(true);
    expect(
      check({ questionId: 'q', operator: 'gt', value: 0 }, { q: 'abc' }),
    ).toBe(false);
  });

  it('daysSince boundaries', () => {
    const gt = { questionId: 'd', operator: 'daysSinceGt', value: 21 } as const;
    const lte = {
      questionId: 'd',
      operator: 'daysSinceLte',
      value: 21,
    } as const;
    expect(check(gt, { d: '2026-01-11' })).toBe(false); // 21 days
    expect(check(lte, { d: '2026-01-11' })).toBe(true);
    expect(check(gt, { d: '2026-01-10' })).toBe(true); // 22 days
    expect(check(lte, { d: '2026-01-10' })).toBe(false);
    expect(check(lte, { d: 'not a date' })).toBe(false);
    expect(check(gt, { d: 20260101 })).toBe(false);
  });
});
