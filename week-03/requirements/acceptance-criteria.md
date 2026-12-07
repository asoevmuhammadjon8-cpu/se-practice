# Acceptance criteria — three selected stories

Assumptions first, then the criteria. Each block names the story it belongs to. 3 to 5 criteria per
story, every one in Given / When / Then form, and every set covers a validation or error case — not
three happy paths.

Reviewed from the Prompt 2 output (original in `lab-report.md` §4); changes and reasons in §5.

---

## Assumptions

These must settle the two questions the scenario leaves open. Either answer is accepted; no answer
is not.

- **Overlap:** a booking that ends exactly when another begins is **allowed** (not an overlap) under R3, because a booking covers its start time up to but not including its end time, so 10:00–11:00 and 11:00–12:00 share no minute and the room is never double-used.
- **Duration:** a booking of exactly two hours is **allowed** under R2, because R2 says "at most two hours", which includes two hours; a booking of 2 h 01 min is refused. A booking whose end is not after its start is also refused.
- All times are campus local time, to the minute. "In the future" (R1) means the start is later than the moment the request is sent; a start equal to the current minute is refused.
- Only active bookings count for R3; a cancelled booking never makes a slot unavailable.
- A booking has started once its start time is reached.
- R4 is checked when a booking request is sent. Blocking a room does not cancel bookings made before the block.
- Only an Administrator can block a room; how the system knows who is asking is outside this scenario.
- Room B12 and the times used below are example data only.

---

## US-02 — Book room

### AC-01
- **Given** Room B12 is not blocked and has no booking tomorrow between 14:00 and 16:00
- **When** a Student books Room B12 tomorrow from 14:00 to 16:00 (exactly two hours)
- **Then** the booking is accepted and held for that Student, and that slot is no longer offered as free for Room B12

### AC-02
- **Given** the time now is 10:00 today and Room B12 is not blocked
- **When** a Student tries to book Room B12 today from 09:30 to 10:30
- **Then** the request is refused, no booking is made, and the Student is told the booking must start in the future (R1)

### AC-03
- **Given** Room B12 is not blocked and free tomorrow from 09:00 to 13:00
- **When** a Student tries to book Room B12 tomorrow from 09:00 to 11:01 (2 h 01 min)
- **Then** the request is refused, no booking is made, and the Student is told a booking lasts at most two hours (R2)

### AC-04
- **Given** Room B12 already has an active booking tomorrow from 14:00 to 15:00
- **When** a Student tries to book Room B12 tomorrow from 14:30 to 15:30
- **Then** the request is refused, the existing booking is not changed, and the Student is told the time overlaps an existing booking (R3)

### AC-05
- **Given** Room B12 is not blocked and already has an active booking tomorrow from 14:00 to 15:00
- **When** a Student books Room B12 tomorrow from 15:00 to 16:00
- **Then** the booking is accepted, because a booking that starts exactly when another ends is not an overlap

---

## US-03 — Cancel booking

### AC-06
- **Given** Student A has an active booking for Room B12 tomorrow from 14:00 to 15:00
- **When** Student A cancels that booking
- **Then** the booking is cancelled and Room B12 tomorrow 14:00–15:00 is offered as free again

### AC-07
- **Given** Student B has an active future booking for Room B12
- **When** Student A tries to cancel Student B's booking
- **Then** the request is refused, the booking stays active, and Student A is told only their own bookings can be cancelled

### AC-08
- **Given** Student A has a booking for Room B12 today from 10:00 to 11:00, and the time now is 10:00
- **When** Student A tries to cancel it
- **Then** the request is refused and the booking stays as it is, because a booking that has started cannot be cancelled

### AC-09
- **Given** Student A's booking for Room B12 has already been cancelled
- **When** Student A tries to cancel it again
- **Then** nothing changes and Student A is told the booking is already cancelled

### AC-10
- **Given** Student A has a future booking for Room B12, and Room B12 was blocked after that booking was made
- **When** Student A cancels the booking
- **Then** the booking is cancelled and Room B12 stays blocked, so the released slot is not offered to anyone

---

## US-05 — Block room

### AC-11
- **Given** Room B12 is not blocked
- **When** an Administrator blocks Room B12
- **Then** Room B12 is blocked and none of its slots is offered as free

### AC-12
- **Given** Room B12 is blocked
- **When** a Student tries to book Room B12 tomorrow from 10:00 to 11:00
- **Then** the request is refused, no booking is made, and the Student is told the room is blocked (R4)

### AC-13
- **Given** Room B12 has an active booking tomorrow from 14:00 to 15:00
- **When** an Administrator blocks Room B12
- **Then** that existing booking stays active and unchanged

### AC-14
- **Given** Room B12 is not blocked
- **When** a Student (not an Administrator) tries to block Room B12
- **Then** the request is refused and Room B12 stays bookable

### AC-15
- **Given** Room B12 is already blocked
- **When** an Administrator tries to block Room B12 again
- **Then** nothing changes and the Administrator is told the room is already blocked
