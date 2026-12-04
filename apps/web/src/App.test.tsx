import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  fixtureGuidedIssue,
  fixtureInfoIssue,
  fixtureIssues,
  fixturePlans,
} from '@ratl/shared';
import { App } from './App.tsx';
import { ActionPlanPage } from './features/resolution/ActionPlanPage.tsx';
import { parseHash } from './lib/routing.ts';

const go = (hash: string) =>
  act(() => {
    window.location.hash = hash;
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });

beforeEach(() => {
  sessionStorage.clear();
  window.location.hash = '#/';
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('parseHash', () => {
  it('parses every route', () => {
    expect(parseHash('')).toEqual({ name: 'home' });
    expect(parseHash('#/')).toEqual({ name: 'home' });
    expect(parseHash('#/issues/a')).toEqual({ name: 'issue', id: 'a' });
    expect(parseHash('#/issues/a/intake')).toEqual({ name: 'intake', id: 'a' });
    expect(parseHash('#/issues/a/plan/')).toEqual({ name: 'plan', id: 'a' });
    expect(parseHash('#/nope')).toEqual({ name: 'not-found' });
  });
});

describe('App', () => {
  it('lists issues and filters by search', () => {
    render(<App issues={fixtureIssues} />);
    for (const issue of fixtureIssues)
      expect(screen.getAllByText(issue.title).length).toBeGreaterThan(0);

    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'parking' },
    });
    expect(screen.getByText('1 matching issues')).toBeInTheDocument();

    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'zzzz' },
    });
    expect(screen.getByText('Nothing matches that yet.')).toBeInTheDocument();
  });

  it('walks from an issue to an action plan', async () => {
    render(<App issues={fixtureIssues} />);
    fireEvent.click(screen.getAllByText(fixtureGuidedIssue.title)[0]!);
    expect(window.location.hash).toBe(`#/issues/${fixtureGuidedIssue.id}`);
    await go(window.location.hash);

    fireEvent.click(screen.getByRole('button', { name: 'Build your case' }));
    await go(window.location.hash);

    // Required fields are enforced.
    fireEvent.click(screen.getByRole('button', { name: 'Get my action plan' }));
    expect(screen.getByRole('alert')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Your name/), {
      target: { value: 'Pat' },
    });
    fireEvent.change(screen.getByLabelText(/Unit address/), {
      target: { value: '1 Main St' },
    });
    fireEvent.change(screen.getByLabelText(/Date you moved out/), {
      target: { value: '2020-01-01' },
    });
    fireEvent.change(screen.getByLabelText(/Deposit amount/), {
      target: { value: '1000' },
    });
    fireEvent.click(screen.getByRole('radio', { name: 'No' }));
    fireEvent.change(screen.getByLabelText(/agree in writing/), {
      target: { value: 'no' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Get my action plan' }));
    await go(window.location.hash);

    expect(
      screen.getByText('This protection may apply to you'),
    ).toBeInTheDocument();
    const letter = screen.getByLabelText<HTMLTextAreaElement>(
      'Letter to your landlord',
    );
    expect(letter.value).toContain('Pat');
    expect(letter.value).toContain('$1,000.00');
    expect(letter.value).toContain('[Landlord name]');
  });

  it('sends a refreshed plan page back to the questionnaire', async () => {
    render(<App issues={fixtureIssues} />);
    await go(`#/issues/${fixtureGuidedIssue.id}/plan`);
    expect(window.location.hash).toBe(
      `#/issues/${fixtureGuidedIssue.id}/intake`,
    );
  });

  it('has no questionnaire for informational issues', async () => {
    render(<App issues={fixtureIssues} />);
    await go(`#/issues/${fixtureInfoIssue.id}/intake`);
    expect(window.location.hash).toBe(`#/issues/${fixtureInfoIssue.id}`);
  });

  it('shows not found for unknown issues', async () => {
    render(<App issues={fixtureIssues} />);
    await go('#/issues/does-not-exist');
    expect(screen.getByText('Not found.')).toBeInTheDocument();
  });
});

describe('ActionPlanPage', () => {
  const props = {
    issue: fixtureGuidedIssue,
    onBack: () => {},
    onRestart: () => {},
  };

  it('renders every applicability state', () => {
    for (const plan of Object.values(fixturePlans)) {
      const { unmount } = render(<ActionPlanPage {...props} plan={plan} />);
      expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
      unmount();
    }
  });

  it('falls back to manual copy when the clipboard fails', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error('denied')) },
    });
    render(
      <ActionPlanPage
        {...props}
        plan={fixturePlans['potentially-applicable']}
      />,
    );
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copy letter' }));
    });
    expect(screen.getByText(/press Ctrl\+C/)).toBeInTheDocument();
  });
});
