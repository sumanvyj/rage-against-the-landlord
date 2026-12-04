import { fixtureGuidedIssue, fixtureIssues } from '@ratl/shared';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
import { App } from '../../App.tsx';
import { todayLocal } from '../../lib/routing.ts';
import { KEY } from './useSaved.ts';

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  window.location.hash = '#/';
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  vi.spyOn(window, 'confirm').mockReturnValue(true);
});

const box = () =>
  screen.getByLabelText<HTMLTextAreaElement>("What's your landlord doing?");

const moveOut = (daysAgo: number) =>
  new Date(Date.parse(todayLocal()) - daysAgo * 86_400_000)
    .toISOString()
    .slice(0, 10);

const go = (hash: string) =>
  act(() => {
    window.location.hash = hash;
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });

const save = (daysAgo: number) =>
  localStorage.setItem(
    KEY,
    JSON.stringify({
      complaint: 'my deposit',
      answers: { [fixtureGuidedIssue.id]: { moveOutDate: moveOut(daysAgo) } },
      fromLetter: {},
    }),
  );

it('survives a refresh, and is saved on the device only when asked', () => {
  const first = render(<App issues={fixtureIssues} />);
  fireEvent.change(box(), { target: { value: 'They kept my deposit' } });
  expect(localStorage.getItem(KEY)).toBeNull();
  first.unmount();

  const second = render(<App issues={fixtureIssues} />);
  expect(box().value).toBe('They kept my deposit');
  fireEvent.click(screen.getByText('Save on this device'));
  expect(sessionStorage.getItem(KEY)).toBeNull();
  second.unmount();

  render(<App issues={fixtureIssues} />);
  expect(box().value).toBe('They kept my deposit');
});

it('shows the deadline on return, with a calendar reminder', () => {
  save(10);
  render(<App issues={fixtureIssues} />);
  expect(screen.getByText('Your landlord has 11 days left.')).toBeVisible();
  expect(
    decodeURIComponent(
      screen.getByText<HTMLAnchorElement>('Add deadline to calendar').href,
    ),
  ).toContain(`DTSTART;VALUE=DATE:${moveOut(-11).replaceAll('-', '')}`);
});

it('deletes everything from any page and goes home', async () => {
  save(40);
  render(<App issues={fixtureIssues} />);
  await go(`#/issues/${fixtureGuidedIssue.id}/intake`);
  fireEvent.click(screen.getByText('Delete my answers'));
  expect(window.location.hash).toBe('#/');
  expect(box().value).toBe('');
  expect(screen.getByText(/^Deleted\./)).toBeVisible();
  expect(screen.queryByText(/deadline passed/)).toBeNull();
  expect(localStorage.length + sessionStorage.length).toBe(0);
});

it('keeps half-finished answers', async () => {
  const { unmount } = render(<App issues={fixtureIssues} />);
  await go(`#/issues/${fixtureGuidedIssue.id}/intake`);
  fireEvent.change(screen.getByLabelText(/Your name/), {
    target: { value: 'Alex' },
  });
  unmount();
  render(<App issues={fixtureIssues} />);
  expect(screen.getByLabelText(/Your name/)).toHaveValue('Alex');
});

it('ignores broken saved data', () => {
  localStorage.setItem(KEY, '{"complaint":1}');
  render(<App issues={fixtureIssues} />);
  expect(box().value).toBe('');
});

it('offers to save once there is a plan, and only saves if asked', async () => {
  sessionStorage.setItem(
    KEY,
    JSON.stringify({
      complaint: '',
      answers: { [fixtureGuidedIssue.id]: { moveOutDate: moveOut(10) } },
      fromLetter: {},
    }),
  );
  render(<App issues={fixtureIssues} />);
  expect(screen.queryByText('Not now')).toBeNull();
  await go(`#/issues/${fixtureGuidedIssue.id}/plan`);
  fireEvent.click(screen.getByText('Not now'));
  expect(screen.queryByText('Not now')).toBeNull();
  expect(localStorage.getItem(KEY)).toBeNull();

  await go('#/');
  await go(`#/issues/${fixtureGuidedIssue.id}/plan`);
  fireEvent.click(screen.getAllByText('Save on this device')[0]!);
  expect(screen.getByText('Saved on this device.')).toBeVisible();
  expect(localStorage.getItem(KEY)).not.toBeNull();
});
