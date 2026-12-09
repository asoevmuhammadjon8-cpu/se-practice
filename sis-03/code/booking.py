# booking.py
"""Smart Campus Room Availability Checker."""


def can_book(start, end, now, blocked, existing):
    """Return True only if the request [start, end) meets AC1-AC4.

    Times are integer minutes from midnight. Intervals include their start
    and exclude their end. The function reads `existing` and never changes it.
    """
    # AC3: a blocked room rejects every request.
    if blocked:
        return False

    # AC1: the request fits within the day and has a positive length.
    if not (0 <= start < end <= 1440):
        return False

    # AC1: the request starts strictly after now.
    if start <= now:
        return False

    # AC2: the request lasts at most 120 minutes (exactly 120 is allowed).
    if end - start > 120:
        return False

    # AC4: no overlap with any booking. Touching at an endpoint is allowed.
    for booked_start, booked_end in existing:
        if start < booked_end and booked_start < end:
            return False

    # AC5: the result is always the literal True or False.
    return True
