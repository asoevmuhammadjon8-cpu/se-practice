// Part 3 of 3: UI DISPLAY. Reads the form, calls checkAvailability, shows the result.
// Only textContent is used, never innerHTML, so typed input cannot become markup.
import { BOOKINGS, ROOM } from './bookings.js';
import { checkAvailability } from './availability.js';

function renderBookings(list) {
  list.replaceChildren(
    ...BOOKINGS.map((b) => {
      const li = document.createElement('li');
      li.textContent = `${b.id} ${b.start}-${b.end}`;
      return li;
    }),
  );
}

function show(result) {
  const box = document.getElementById('result');
  box.hidden = false;
  box.dataset.state = result.isAvailable ? 'available' : 'unavailable';
  document.getElementById('decision').textContent = result.isAvailable ? 'Available' : 'Unavailable';
  document.getElementById('isAvailable').textContent = String(result.isAvailable);
  document.getElementById('reasonCode').textContent = result.reasonCode;
  document.getElementById('message').textContent = result.message;
}

export function init() {
  document.getElementById('room').textContent = ROOM;
  renderBookings(document.getElementById('bookings'));
  document.getElementById('checker').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    show(checkAvailability({
      start: form.start.value,
      durationMinutes: form.durationMinutes.value,
      roomBlocked: form.roomBlocked.value,
      now: form.now.value,
    }));
    renderBookings(document.getElementById('bookings')); // re-read after each check (T8)
  });
}

init();
