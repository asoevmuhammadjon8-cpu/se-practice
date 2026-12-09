// @vitest-environment jsdom
import { test, expect, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import App from './App';

// The rendered page with the demo catalog from rooms.ts (fixed NOW = 08:00).
// Room A-101 is booked 10:00-11:00 and 13:00-14:00; Seminar Room B-204 is booked 15:00-17:00.
afterEach(cleanup);

test('INT F5: same 15:00-16:00, switching from A-101 to B-204 refreshes the result to Unavailable', () => {
  render(<App />);
  fireEvent.click(screen.getByLabelText(/Room A-101/));
  fireEvent.click(screen.getByRole('button', { name: /Check/ }));
  expect(screen.getByRole('status').textContent).toBe('Available: Room A-101 is free from 15:00 to 16:00.');
  fireEvent.click(screen.getByLabelText(/Seminar Room B-204/));
  expect(screen.getByRole('status').textContent).toBe(
    'Unavailable: Seminar Room B-204 cannot be booked from 15:00 to 16:00.',
  );
});

test('F4: 500 attendees shows the empty state and no Check button', () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText('Attendees'), { target: { value: '500' } });
  expect(screen.getByRole('status').textContent).toMatch(/No rooms match these requirements/);
  expect(screen.queryByRole('button', { name: /Check/ })).toBeNull();
});
