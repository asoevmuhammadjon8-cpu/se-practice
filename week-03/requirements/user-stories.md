# User stories — Smart Campus study room booking

6 to 8 stories. Keep the shape exactly: ID, the As/I want/so that sentence, a priority, one
assumption. Roles are **Student** or **Administrator** only.

Seven stories, reviewed from the Prompt 1 output (original in `lab-report.md` §2). Every change is
listed with its reason in `lab-report.md` §3.

---

### US-01
**Story:** As a Student, I want to see which study rooms are free and at what times, so that I can choose a slot before I try to book.
**Priority:** High
**Assumption:** Availability is shown per room for a day the student chooses; a blocked room (R4) and a slot already taken (R3) are shown as not free.

### US-02
**Story:** As a Student, I want to reserve a free room for a time slot, so that the room is held for my individual or group study.
**Priority:** High
**Assumption:** The student chooses the room, the start time and the end time; a request that breaks any of R1–R4 is refused as a whole and the student is told which rule it broke.

### US-03
**Story:** As a Student, I want to cancel a booking I made, so that the room is released for other students when I no longer need it.
**Priority:** High
**Assumption:** A student can cancel only their own bookings, and only before the booking has started.

### US-04
**Story:** As a Student, I want to receive a confirmation when my booking or cancellation succeeds, so that I know whether the room is held for me.
**Priority:** Medium
**Assumption:** The system sends exactly one confirmation per successful booking and one per successful cancellation, and nothing else; a refused request gets a refusal message, not a confirmation.

### US-05
**Story:** As an Administrator, I want to block a room, so that students cannot book a room that is out of service.
**Priority:** High
**Assumption:** Blocking a room stops new bookings only; bookings made before the block stay as they are, because the scenario says nothing about them.

### US-06
**Story:** As an Administrator, I want to unblock a room, so that students can book it again once it is usable.
**Priority:** Medium
**Assumption:** A room stays blocked until an administrator unblocks it; after unblocking, its free slots appear in availability at once and can be booked under R1–R3.

### US-07
**Story:** As an Administrator, I want to see, for a period I choose, how many bookings each room had and for how many hours it was booked, so that I can tell which rooms are in heavy demand and which are rarely used.
**Priority:** Low
**Assumption:** Usage is counted only from bookings made in the system; cancelled bookings are reported separately and are not counted as use.
