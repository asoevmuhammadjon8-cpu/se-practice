## Rules used

- **R1:** A booking must start in the future.
- **R2:** A booking can last at most two hours.
- **R3:** Two bookings for the same room cannot overlap.
- **R4:** A blocked room cannot be booked.

## Assumptions

1. All times use the campus's local time. "In the future" means the start time is later than the moment the request is sent.
2. A booking of exactly two hours is allowed. The end time must be later than the start time, so a booking with zero or negative length breaks R2.
3. Two bookings overlap if their time ranges share any minute. Bookings that only touch are allowed (for example, 10:00–11:00 followed by 11:00–12:00).
4. Only active bookings count for R3. Cancelled bookings never block a time slot.
5. A booking "has started" once its start time is reached.
6. R4 is checked when the booking request is sent. A block does not cancel bookings that already exist.
7. If a request breaks more than one rule, the student is told every rule it broke.
8. Only users with the Administrator role can block a room.

---

## US-02: Reserve a room

**AC1: Valid booking (success)**
- **Given** Room B12 is not blocked and has no bookings tomorrow from 14:00 to 16:00
- **When** a student books Room B12 from 14:00 to 16:00 tomorrow
- **Then** the booking is saved under that student's name
- **And** the student sees a confirmation with the room, date and times
- **And** Room B12 shows as booked for that slot.

**AC2: Start time in the past (R1)**
- **Given** the time now is 10:00 today
- **When** a student tries to book Room B12 from 09:00 to 10:30 today
- **Then** the request is refused and no booking is saved
- **And** the student is told the booking must start in the future (R1).

**AC3: Too long or invalid length (R2)**
- **Given** Room B12 is free tomorrow from 09:00 to 13:00
- **When** a student tries to book it from 09:00 to 11:30, or from 11:00 to 10:00
- **Then** the request is refused and no booking is saved
- **And** the student is told a booking must end after it starts and last no more than two hours (R2).

**AC4: Overlaps an existing booking (R3)**
- **Given** Room B12 already has an active booking tomorrow from 14:00 to 15:00
- **When** a student tries to book Room B12 from 14:30 to 15:30 tomorrow
- **Then** the request is refused as a whole, and the existing booking is not changed
- **And** the student is told the time overlaps an existing booking (R3).

**AC5: Room is blocked (R4)**
- **Given** an administrator has blocked Room B12
- **When** a student tries to book Room B12 for any future slot of two hours or less
- **Then** the request is refused and no booking is saved
- **And** the student is told the room is blocked and cannot be booked (R4).

---

## US-03: Cancel a booking

**AC1: Cancel own future booking (success)**
- **Given** Student A has an active booking for Room B12 tomorrow from 14:00 to 15:00
- **When** Student A cancels that booking
- **Then** the booking's status changes to "Cancelled" and Student A sees a confirmation
- **And** another student can now book Room B12 from 14:00 to 15:00 tomorrow.

**AC2: Someone else's booking (validation)**
- **Given** Student B has an active future booking for Room B12
- **When** Student A tries to cancel that booking
- **Then** the request is refused and the booking stays active
- **And** Student A is told they can cancel only their own bookings.

**AC3: Booking has already started (error)**
- **Given** Student A's booking for Room B12 runs from 10:00 to 11:00 today, and the time now is 10:15
- **When** Student A tries to cancel it
- **Then** the request is refused and the booking stays as it is
- **And** Student A is told a booking cannot be cancelled after it has started.

**AC4: Booking was already cancelled (alternative)**
- **Given** Student A's booking for Room B12 has already been cancelled
- **When** Student A tries to cancel it again
- **Then** nothing changes
- **And** Student A is told the booking is already cancelled.

**AC5: Booking in a room blocked later (alternative)**
- **Given** Student A has a future booking for Room B12, and Room B12 was blocked after that booking was made
- **When** Student A cancels the booking
- **Then** the booking's status changes to "Cancelled"
- **And** Room B12 stays blocked, so no one can book the freed slot.

---

## US-05: Block a room

**AC1: Block an available room (success)**
- **Given** Room B12 is not blocked
- **When** an administrator blocks Room B12
- **Then** Room B12's status changes to "Blocked" and the administrator sees a confirmation
- **And** any later booking request for Room B12 is refused under R4.

**AC2: Existing bookings are kept (alternative)**
- **Given** Room B12 has an active booking tomorrow from 14:00 to 15:00
- **When** an administrator blocks Room B12
- **Then** that booking stays active and unchanged
- **And** new booking requests for Room B12 are refused.

**AC3: A non-administrator tries to block (validation)**
- **Given** a user is logged in with the Student role
- **When** that user tries to block Room B12
- **Then** the request is refused and Room B12's status does not change
- **And** the user is told that only administrators can block rooms.

**AC4: Room is already blocked (alternative)**
- **Given** Room B12 is already blocked
- **When** an administrator tries to block Room B12 again
- **Then** nothing changes
- **And** the administrator is told the room is already blocked.
