// User-facing output: writes a result and the booking list into the page.
// Uses textContent only, never innerHTML, so names are shown as text.

export function showResult(el, result) {
  el.className = "result " + (result.status === "BOOKED" ? "ok" : "no");
  el.textContent = `${result.status}: ${result.message} (left: ${result.left})`;
}

export function showBookings(listEl, leftEl, state, left) {
  listEl.replaceChildren(
    ...state.bookings.map((b) => {
      const li = document.createElement("li");
      li.textContent = `${b.name} - ${b.spots}`;
      return li;
    })
  );
  leftEl.textContent = String(left);
}

// Plain-text line for the command-line case runner.
export function formatResult(result) {
  return `${result.status} | ${result.message} | left ${result.left}`;
}
