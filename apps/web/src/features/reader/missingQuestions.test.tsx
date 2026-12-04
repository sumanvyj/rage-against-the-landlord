import { tenantIssues } from '@ratl/shared';
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
import { App } from '../../App.tsx';

beforeEach(() => {
  window.location.hash = '#/';
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

it('asks the missing question on the plan before writing the letter', async () => {
  render(<App issues={tenantIssues} />);
  fireEvent.change(screen.getByLabelText("What's your landlord doing?"), {
    target: {
      value: 'I moved out October 15, 2026 and they still have my deposit.',
    },
  });
  fireEvent.click(screen.getByText(/kept my security deposit →/));
  const nothing = await screen.findByRole('button', { name: /^Nothing:/ });
  expect(document.getElementById('letter')).toBeNull();
  fireEvent.click(nothing);
  expect(document.getElementById('letter')).not.toBeNull();
  expect(screen.queryByRole('button', { name: /^Nothing:/ })).toBeNull();
});
