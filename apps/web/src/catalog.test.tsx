import { act, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fixtureIssues, tenantIssues, type TenantIssue } from '@ratl/shared';
import { App } from './App.tsx';
import { isVerified, visibleIssues } from './lib/catalog.ts';

const go = (hash: string) =>
  act(() => {
    window.location.hash = hash;
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });

const verified = (issue: TenantIssue): TenantIssue => ({
  ...issue,
  sources: issue.sources.map((s) => ({ ...s, verifiedBy: 'human' })),
});

beforeEach(() => {
  window.location.hash = '#/';
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

describe('visibleIssues', () => {
  it('hides drafts unless asked', () => {
    const issues = [fixtureIssues[0]!, verified(fixtureIssues[1]!)];
    expect(visibleIssues(issues, true)).toHaveLength(2);
    expect(visibleIssues(issues, false).map((i) => i.id)).toEqual([
      fixtureIssues[1]!.id,
    ]);
    expect(isVerified({ ...fixtureIssues[0]!, sources: [] })).toBe(false);
  });
});

describe('App with no visible issues', () => {
  it('shows coming soon instead of empty lists', () => {
    render(<App issues={[]} />);
    expect(screen.getByText('Coming soon')).toBeInTheDocument();
    expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
  });
});

describe('drafts', () => {
  it('are labelled on guide pages', async () => {
    render(<App issues={fixtureIssues} />);
    await go(`#/issues/${fixtureIssues[0]!.id}`);
    expect(
      screen.getByText(/hasn't checked this guide's sources/),
    ).toBeInTheDocument();
  });

  it('are not labelled once verified', async () => {
    render(<App issues={[verified(fixtureIssues[0]!)]} />);
    await go(`#/issues/${fixtureIssues[0]!.id}`);
    expect(
      screen.queryByText(/hasn't checked this guide's sources/),
    ).not.toBeInTheDocument();
  });
});

describe('real catalog', () => {
  it.each(tenantIssues.map((i) => [i.id, i] as const))(
    '%s renders its pages',
    async (_id, issue) => {
      render(<App issues={tenantIssues} />);
      await go(`#/issues/${issue.id}`);
      expect(
        screen.getByRole('heading', { level: 1, name: issue.title }),
      ).toBeInTheDocument();
      if (issue.workflow === 'guided') {
        await go(`#/issues/${issue.id}/intake`);
        for (const q of issue.questions)
          expect(screen.getAllByText(q.label).length).toBeGreaterThan(0);
      }
    },
  );
});

describe('featured section', () => {
  const title = 'Rights you might not know you have';

  it('is hidden when it would repeat every issue', () => {
    const guided = fixtureIssues.filter((i) => i.workflow === 'guided');
    render(<App issues={guided} />);
    expect(screen.queryByText(title)).not.toBeInTheDocument();
  });

  it('is shown when it is a subset of all issues', () => {
    render(<App issues={fixtureIssues} />);
    expect(screen.getByText(title)).toBeInTheDocument();
  });
});
