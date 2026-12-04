import { describe, expect, it } from 'vitest';
import { fixtureGuidedIssue } from '../fixtures.ts';
import type { Answers } from '../types.ts';
import { buildTimeline } from './timeline.ts';

const answers: Answers = {
  moveOutDate: '2026-10-15',
  receivedAnything: false,
  depositAppliedToRent: 'no',
};
const build = (changes: Answers, today: string) =>
  buildTimeline(fixtureGuidedIssue, { ...answers, ...changes }, today);

describe('buildTimeline', () => {
  it('counts the days past the deadline', () => {
    const timeline = build({}, '2026-12-03');
    expect(timeline?.daysLate).toBe(28);
    expect(timeline?.confirmed).toBe(true);
    expect(timeline?.events.map((e) => e.date)).toEqual([
      '2026-10-15',
      '2026-11-05',
    ]);
  });

  it('counts the days left, including the deadline day itself', () => {
    expect(build({}, '2026-10-30')?.daysLate).toBe(-6);
    expect(build({}, '2026-11-05')?.daysLate).toBe(0);
  });

  it('never says the landlord is late when it is not established', () => {
    expect(build({ depositAppliedToRent: 'yes' }, '2026-12-03')).toBe(
      undefined,
    );
    expect(
      build({ depositAppliedToRent: 'unsure' }, '2026-12-03')?.confirmed,
    ).toBe(false);
    expect(build({ receivedAnything: true }, '2026-12-03')).toBe(undefined);
  });
});
