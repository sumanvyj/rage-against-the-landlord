import { describe, expect, it } from 'vitest';
import { fixtureGuidedIssue } from '../fixtures.ts';
import type { Question } from '../types.ts';
import { UNSURE } from '../types.ts';
import { renderTemplate } from './index.ts';

const TODAY = '2026-02-01';
const questions: Question[] = fixtureGuidedIssue.questions;

describe('renderTemplate', () => {
  it('substitutes answers and today', () => {
    expect(
      renderTemplate(
        '{{today}}: {{tenantName}}',
        { tenantName: 'Ana' },
        questions,
        TODAY,
      ),
    ).toBe('2026-02-01: Ana');
  });

  it('renders unresolved and unsure tokens as [label]', () => {
    expect(
      renderTemplate(
        'Dear {{landlordName}} at {{unitAddress}}',
        { unitAddress: UNSURE },
        questions,
        TODAY,
      ),
    ).toBe('Dear [Landlord name] at [Unit address]');
  });

  it('falls back to [questionId] for unknown tokens', () => {
    expect(renderTemplate('Hi {{ mystery }}', {}, questions, TODAY)).toBe(
      'Hi [mystery]',
    );
  });

  it('formats Amount fields as USD, including zero', () => {
    expect(
      renderTemplate(
        '{{depositAmount}}',
        { depositAmount: 2500 },
        questions,
        TODAY,
      ),
    ).toBe('$2,500.00');
    expect(
      renderTemplate(
        '{{depositAmount}}',
        { depositAmount: 0 },
        questions,
        TODAY,
      ),
    ).toBe('$0.00');
  });

  it('formats booleans as Yes/No and plain numbers as-is', () => {
    expect(
      renderTemplate(
        '{{receivedAnything}} {{count}}',
        { receivedAnything: false, count: 3 },
        questions,
        TODAY,
      ),
    ).toBe('No 3');
    expect(
      renderTemplate(
        '{{receivedAnything}}',
        { receivedAnything: true },
        questions,
        TODAY,
      ),
    ).toBe('Yes');
  });

  it('leaves non-placeholder text untouched', () => {
    expect(renderTemplate('No tokens here.', {}, questions, TODAY)).toBe(
      'No tokens here.',
    );
  });
});
