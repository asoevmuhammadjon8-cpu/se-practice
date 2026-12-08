// Input validation only: turns raw form text into clean values or a rule error.
// Contract rules R1 (name) and R2 (spots). No state, no DOM.

export const NAME_ERROR = "Enter a name of 2-30 letters.";
export const SPOTS_ERROR = "Choose 1 to 4 spots.";

const NAME_PATTERN = /^\p{L}+(?:[ -]\p{L}+)*$/u;
const SPOTS_PATTERN = /^[1-4]$/;

export function validateName(raw) {
  // NFC first: "José" typed as e + combining accent becomes one letter (finding 5).
  const name = String(raw ?? "").normalize("NFC").trim();
  if (name.length < 2 || name.length > 30 || !NAME_PATTERN.test(name)) {
    return { ok: false, rule: "R1", message: NAME_ERROR };
  }
  return { ok: true, value: name };
}

export function validateSpots(raw) {
  const text = String(raw ?? "").trim();
  if (!SPOTS_PATTERN.test(text)) {
    return { ok: false, rule: "R2", message: SPOTS_ERROR };
  }
  return { ok: true, value: Number(text) };
}

export function validateRequest(rawName, rawSpots) {
  const name = validateName(rawName);
  if (!name.ok) return name;
  const spots = validateSpots(rawSpots);
  if (!spots.ok) return spots;
  return { ok: true, name: name.value, spots: spots.value };
}
