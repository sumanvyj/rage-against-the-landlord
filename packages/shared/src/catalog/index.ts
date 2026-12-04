// Owned by the legal catalog workstream. Combine every catalog file here, e.g.
//   import { depositIssues } from './deposits.ts';
//   export const tenantIssues: TenantIssue[] = [...depositIssues, ...];
// Every issue must pass validateIssues() (see catalog.test.ts).

import type { TenantIssue } from '../types.ts';
import { depositIssues } from './deposits.ts';
import { entryLockoutIssues } from './entry-lockout.ts';
import { repairsRentIssues } from './repairs-rent.ts';
import { serviceIssues } from './services.ts';

export const tenantIssues: TenantIssue[] = [
  ...depositIssues,
  ...serviceIssues,
  ...repairsRentIssues,
  ...entryLockoutIssues,
];
