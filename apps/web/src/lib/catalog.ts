import type { TenantIssue } from '@ratl/shared';

/** An issue is verified once a person has checked every one of its sources. */
export const isVerified = (issue: TenantIssue) =>
  issue.sources.length > 0 &&
  issue.sources.every((s) => s.verifiedBy === 'human');

/**
 * Production shows only verified issues. Development also shows drafts
 * (issues with any 'ai-only' source), marked as drafts in the UI.
 */
export const visibleIssues = (issues: TenantIssue[], includeDrafts: boolean) =>
  includeDrafts ? issues : issues.filter(isVerified);
