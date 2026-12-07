"""Smart Campus study room booking: availability check for one room."""

MINUTES_PER_DAY = 1440
MAX_DURATION = 120


def can_book(start, end, now, blocked, existing):
    """Return True if [start, end) can be booked for this room, else False.

    Times are integer minutes after midnight on one date.
    Intervals include the start and exclude the end.
    `existing` holds (start, end) tuples of this room's active bookings;
    it is only read, never modified.
    """
    # AC1: valid interval within the day
    if not (0 <= start < end <= MINUTES_PER_DAY):
        return False

    # AC1: booking must start in the future
    if start <= now:
        return False

    # AC2: at most 120 minutes
    if end - start > MAX_DURATION:
        return False

    # AC3: room must not be blocked
    if blocked:
        return False

    # AC4: no overlap with any existing booking (touching is allowed)
    for booked_start, booked_end in existing:
        if start < booked_end and booked_start < end:
            return False

    # AC5: every condition holds
    return True
