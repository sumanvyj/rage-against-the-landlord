// Owned by the legal catalog workstream. Combines every catalog file.
// Every issue must pass validateIssues() (see catalog.test.ts).

import type { TenantIssue } from '../types.ts';
import { commonProblemIssues } from './common-problems.ts';
import { depositIssues } from './deposits.ts';
import { entryLockoutIssues } from './entry-lockout.ts';
import { repairsRentIssues } from './repairs-rent.ts';
import { housingServicesIssues } from './housingServices.ts';

export const tenantIssues: TenantIssue[] = [
  ...depositIssues,
  ...housingServicesIssues,
  ...repairsRentIssues,
  ...entryLockoutIssues,
  ...commonProblemIssues,
];
