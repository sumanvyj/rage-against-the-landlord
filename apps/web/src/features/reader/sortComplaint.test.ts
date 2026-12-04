import { expect, test } from 'vitest';
import { tenantIssues } from '@ratl/shared';
import { sortComplaint } from './sortComplaint.ts';

test.each([
  ['They cut off my electricity', 'lockout-or-threats'],
  ['They turned off my water', 'lockout-or-threats'],
  ['He shut my power off', 'lockout-or-threats'],
  ['He threw my things out on the street', 'lockout-or-threats'],
  ["He says he'll call immigration on me", 'lockout-or-threats'],
  ['There are cockroaches in the kitchen', 'pests'],
  ["He just shows up in my apartment when I'm at work", 'entry-without-notice'],
  ['He used his key to get in while I was out', 'entry-without-notice'],
  [
    'They never gave me my money back after I moved out',
    'deposit-not-returned',
  ],
  ['I got a 3-day notice to pay or quit', 'eviction-notice'],
  ['He is punishing me because I complained', 'retaliation'],
  ["They won't rent to me because I have Section 8", 'discrimination'],
  ['There are rats in my kitchen', 'pests'],
  ['They want a huge move-in fee', 'move-in-fees'],
  ['They want 300 dollars more rent every month', 'rent-increase'],
])('%s', (text, id) => {
  expect(sortComplaint(text, tenantIssues)[0]?.issues[0]?.id).toBe(id);
});
