## Smart Campus study room booking: goals and user stories

### Actor goals

**Student**
- Find a free room at a time that suits them (UC-01)
- Reserve that room so it is held for them (UC-02)
- Release a reservation they no longer need (UC-03)
- Know for certain that a booking or cancellation went through (UC-06)

**Administrator**
- Take a room out of service when it cannot be used, and put it back later (UC-04)
- See how rooms are used over a period (UC-05)

### Decisions on the two open questions

- **Back-to-back bookings (R3):** A booking that ends exactly when another begins does **not** overlap. Each booking covers its start time up to, but not including, its end time. For example, 10:00–12:00 and 12:00–13:00 in the same room are both allowed.
- **Two-hour limit (R2):** A booking of **exactly two hours is allowed**. A booking longer than two hours is rejected.

Both decisions also need to be declared in `submission.yml`.

### User stories

**US-01 (UC-01): View availability**
As a Student, I want to see which study rooms are free and at what times, so that I can choose a slot before I try to book.
- **Priority:** Must
- **Assumption:** Blocked rooms (R4) and slots already taken (R3) are shown as unavailable, so the student is only offered times they could actually book.

**US-02 (UC-02): Book room**
As a Student, I want to reserve a free room for a time slot, so that the room is held for my individual or group study.
- **Priority:** Must
- **Assumption:** A booking is accepted only if it starts in the future (R1), lasts two hours or less (R2, exactly two hours allowed), does not overlap another booking for the same room (R3, back-to-back allowed), and the room is not blocked (R4). Otherwise it is rejected with the reason.

**US-03 (UC-03): Cancel booking**
As a Student, I want to cancel a booking I made, so that the room is released for other students when I no longer need it.
- **Priority:** Must
- **Assumption:** A student can cancel only their own bookings, and only before the booking has started.

**US-04 (UC-06): Send confirmation**
As a Student, I want to receive a confirmation when my booking or cancellation succeeds, so that I know for certain whether the room is held for me.
- **Priority:** Should
- **Assumption:** The system sends exactly one confirmation per successful booking or cancellation. It sends no reminders or other messages.

**US-05 (UC-04): Block room**
As an Administrator, I want to block a room, so that students cannot book a room that is out of service.
- **Priority:** Must
- **Assumption:** A blocked room stays blocked until an administrator unblocks it. There is no automatic end date.

**US-06 (UC-04): Unblock room**
As an Administrator, I want to unblock a room, so that students can book it again once it is usable.
- **Priority:** Should
- **Assumption:** After a room is unblocked, its free slots show up in availability (UC-01) straight away and can be booked under R1–R3.

**US-07 (UC-05): Review usage**
As an Administrator, I want to review how rooms were used over a chosen period, so that I can see which rooms are in demand and which are under-used.
- **Priority:** Could
- **Assumption:** Usage is measured only from booking and cancellation records. It does not show whether a student actually turned up, because check-in and attendance are out of scope.

### Scope check

There are seven stories and they cover all six use cases: UC-04 is split into block and unblock, and UC-06 covers both booking and cancellation confirmations. There are only two actors. None of the out-of-scope items appear: no payments, check-in, equipment or maintenance, reminders, logins or accounts, waiting lists, or screen and technical details.

The scenario does not settle one more point that you should flag in your review: what happens to existing future bookings when a room is blocked. R4 only stops new bookings, so I left existing bookings unchanged rather than invent a rule.
