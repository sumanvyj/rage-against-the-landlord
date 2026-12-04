import { describe, expect, it } from 'vitest';
import { validateIssues } from '../validate.ts';
import { tenantIssues } from './index.ts';

describe('tenantIssues', () => {
  it('passes catalog validation', () => {
    expect(validateIssues(tenantIssues)).toEqual([]);
  });
});
