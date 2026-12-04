import { expect, test } from 'vitest';
import { tenantIssues } from '@ratl/shared';
import { sortComplaint } from './sortComplaint.ts';

test.each([
  ['They cut off my electricity', 'lockout-or-threats'],
  ['They turned off my water', 'lockout-or-threats'],
  ['He shut my power off', 'lockout-or-threats'],
  ['He threw my things out on the street', 'lockout-or-threats'],
  ["He says he'll call immigration on me", 'lockout-or-threats'],
  ['There are cockroaches in the kitchen', 'repairs-not-made'],
  ["He just shows up in my apartment when I'm at work", 'entry-without-notice'],
  ['He used his key to get in while I was out', 'entry-without-notice'],
  [
    'They never gave me my money back after I moved out',
    'deposit-not-returned',
  ],
  ['They want 300 dollars more rent every month', 'rent-increase'],
])('%s', (text, id) => {
  expect(sortComplaint(text, tenantIssues)[0]?.issues[0]?.id).toBe(id);
});
