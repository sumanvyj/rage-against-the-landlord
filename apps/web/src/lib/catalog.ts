import type { TenantIssue } from '@ratl/shared';

/** An issue is verified once a person has checked every one of its sources. */
export const isVerified = (issue: TenantIssue) =>
  issue.sources.length > 0 &&
  issue.sources.every((s) => s.verifiedBy === 'human');

/**
 * Only verified issues, unless drafts (issues with any 'ai-only' source) are
 * included; drafts are marked as such in the UI.
 */
export const visibleIssues = (issues: TenantIssue[], includeDrafts: boolean) =>
  includeDrafts ? issues : issues.filter(isVerified);

/**
 * Hackathon demo: show draft (unverified) issues and AI-only translations in
 * production too, clearly labelled. Set to false to show only content a person
 * has verified.
 */
export const SHOW_DRAFTS = true;
