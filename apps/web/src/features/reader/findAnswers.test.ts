import { describe, expect, it } from 'vitest';
import type { Question } from '@ratl/shared';
import { findAnswers } from './findAnswers.ts';

const LETTER = `Bayview Example Properties
November 20, 2026

Dear Alex Rivera,

Re: 100 Example Street, Apt 4

You vacated the unit on October 15, 2026. Your security deposit was $2,400.00.
We deducted $1,550.00 for painting and cleaning.

Sincerely,
Jordan Sample`;

const q = (id: string, label: string, type: Question['type']): Question => ({
  id,
  label,
  type,
});

const questions = [
  q('tenantName', 'Your name', 'text'),
  q('landlordName', 'Landlord name', 'text'),
  q('unitAddress', 'Unit address', 'text'),
  q('moveOutDate', 'Date you moved out and returned keys', 'date'),
  q('depositAmount', 'Deposit amount', 'number'),
  q('receivedAnything', 'Have you received a refund?', 'boolean'),
];

const values = (text: string) =>
  Object.fromEntries(
    findAnswers(text, questions).map((f) => [f.questionId, f.value]),
  );

describe('findAnswers', () => {
  it('copies the facts from a letter and leaves yes/no questions alone', () => {
    expect(values(LETTER)).toEqual({
      tenantName: 'Alex Rivera',
      landlordName: 'Jordan Sample',
      unitAddress: '100 Example Street, Apt 4',
      moveOutDate: '2026-10-15',
      depositAmount: 2400,
    });
  });

  it('does not use a date or amount about something else', () => {
    expect(
      values('Rent of $3,000 is due. This notice is dated 11/20/2026.'),
    ).toEqual({});
  });
});
