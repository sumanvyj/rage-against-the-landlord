import { fixtureIssues } from '@ratl/shared';
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
import { App } from '../../App.tsx';

vi.mock('./readPhoto.ts', () => ({
  readPhoto: async () =>
    'Dear Alex Rivera,\n\nRe: 100 Example Street, Apt 4\n\nYou moved out and returned your keys on October 15, 2026. We are\nholding your security deposit of $2,400.00.\n\nSincerely,\nJordan Sample',
}));

beforeEach(() => {
  sessionStorage.clear();
  window.location.hash = '#/';
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

it('sorts a dumped complaint and goes straight to a dated plan', async () => {
  render(<App issues={fixtureIssues} />);
  fireEvent.change(screen.getByLabelText("What's your landlord doing?"), {
    target: {
      value:
        'There is mold in the bathroom. I moved out Oct 15 and they still have my $2,400 deposit. They locked me out!',
    },
  });
  expect(
    screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent),
  ).toEqual(
    expect.arrayContaining(['Harassment & lockouts', 'Repairs', 'Deposits']),
  );
  fireEvent.click(screen.getByText(/kept my deposit.*→/));
  await screen.findByText(/^The deadline passed \d+ days ago\.$/);
});

it('reads a letter photo into the same box', async () => {
  render(<App issues={fixtureIssues} />);
  fireEvent.change(screen.getByLabelText('Add a photo of a letter'), {
    target: { files: [new File(['x'], 'letter.jpg', { type: 'image/jpeg' })] },
  });
  fireEvent.click(await screen.findByText(/kept my deposit.*→/));
  await screen.findByText(/^The deadline passed \d+ days ago\.$/);
  expect(screen.getByText('Nov 5, 2026')).toBeInTheDocument();
});
