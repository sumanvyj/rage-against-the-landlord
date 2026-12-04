// Owned by the legal catalog workstream. Combines every catalog file.
// Every issue must pass validateIssues() (see catalog.test.ts).

import type { TenantIssue } from '../types.ts';
import { commonProblemIssues } from './common-problems.ts';
import { depositIssues } from './deposits.ts';
import { entryLockoutIssues } from './entry-lockout.ts';
import { harassmentIssues } from './harassment.ts';
import { withHomepageTranslations } from './homepage-translations.ts';
import { housingServicesIssues } from './housingServices.ts';
import { rentIssues } from './rent.ts';
import { repairsIssues } from './repairs.ts';
import { repairsRentIssues } from './repairs-rent.ts';

export const tenantIssues: TenantIssue[] = [
  ...depositIssues,
  ...housingServicesIssues,
  ...repairsRentIssues,
  ...rentIssues,
  ...repairsIssues,
  ...entryLockoutIssues,
  ...harassmentIssues,
  ...commonProblemIssues,
].map(withHomepageTranslations);
