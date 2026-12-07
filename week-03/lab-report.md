# Lab report — Practice #03, Requirements Engineering with AI

Fill in every section. **Do not delete or renumber the headings** — the README points at them and a
missing heading reads as a missing section.

Name: Asoev Muhammadjon
Student ID: 25B032394
GitHub username: asoevmuhammadjon8-cpu

---

## 1. Setup

| | |
| --- | --- |
| AI assistant (tool) | Claude (Anthropic) — three separate fresh sessions, one per prompt, each with no earlier context and no tools |
| Exact model name and version | claude-opus-5-5 (Claude Opus 5.5), frozen for all three prompts |
| Date of the session | 2026-12-07 |
| Diagram renderer used | PlantUML web server (www.plantuml.com/plantuml), SVG |

One tool and one model for all three prompts. If you switched, say why here — it changes what your
findings mean.

No switch. Each prompt went to a new session. Session 1 got the README §1 scenario and Prompt 1; session 2 got
the three revised stories selected for criteria (US-02, US-03, US-05, as written in `requirements/user-stories.md`)
and Prompt 2; session 3 got Prompt 3 alone. Each session was opened with one wrapper line, "Treat this as a plain
chat message. Do not use any tools", because they were run as fresh Claude sub-sessions rather than in the
claude.ai chat window (see `AI_USAGE.md`). The prompts themselves were pasted unchanged. The same originals are
also saved as files in `original/`.

---

## 2. Original AI output — user stories (Part 1)

Paste the **unedited** response to Prompt 1. Do not tidy it. If it is long, paste all of it anyway;
this is the baseline everything else is measured against.

~~~~text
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
~~~~

---

## 3. Story review (Part 2)

One row per change you made. "Kept unchanged" is a valid row and needs a reason too.

| Story (as generated) | What I did | Why | Final ID |
| --- | --- | --- | --- |
| | | | |

**Did the assistant invent anything outside the scenario?** Name it against the out-of-scope list in
README section 1, or write "no, and here is how I checked".

**How many stories did you end with, and why that number?**

---

## 4. Original AI output — acceptance criteria (Part 3)

~~~~text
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
~~~~

---

## 5. Criteria review (Part 3)

| Criterion (as generated) | Problem | What I changed it to | Final ID |
| --- | --- | --- | --- |
| | | | |

**The two open questions.** Write your decision and the reason. Either answer is accepted.

| Question | My decision | Why |
| --- | --- | --- |
| A booking ending exactly when another begins — overlap under R3? | allowed / not-allowed | |
| Is exactly two hours allowed under R2? | allowed / not-allowed | |

**Which invalid or boundary case did the assistant leave out?**

---

## 6. Original AI output — use-case diagram (Part 4)

~~~~text
```plantuml
@startuml SmartCampus_StudyRoomBooking
left to right direction
skinparam packageStyle rectangle
skinparam actorStyle awesome

actor "Student" as Student
actor "Administrator" as Admin

rectangle "Smart Campus Study Room Booking System" {
  usecase "View availability" as UC_View
  usecase "Book room" as UC_Book
  usecase "Cancel booking" as UC_Cancel
  usecase "Send confirmation" as UC_Confirm
  usecase "Block or unblock room" as UC_Block
  usecase "Review usage" as UC_Review
}

' Student associations
Student --> UC_View
Student --> UC_Book
Student --> UC_Cancel

' Administrator associations
Admin --> UC_Block
Admin --> UC_Review

' Every booking or cancellation is always confirmed
UC_Book ..> UC_Confirm : <<include>>
UC_Cancel ..> UC_Confirm : <<include>>

@enduml
```

**Why I modelled it this way:**

- **Actors:** Student and Administrator are both outside the system boundary (the `rectangle`).
- **Student links:** The Student starts View availability, Book room, and Cancel booking. These are the student's own goals.
- **Administrator links:** The Administrator starts Block or unblock room and Review usage. These are management tasks, so a student doesn't use them.
- **Send confirmation:** No actor starts this. The system does it as a required step whenever a booking is made or cancelled. That's why it is joined to Book room and Cancel booking with `<<include>>` and has no actor line.
- **No `<<extend>>`:** None of the use cases is clearly an optional or conditional add-on to another, so I didn't use it.
- **View availability and Book room are separate:** A student can check availability without booking, and the task doesn't say booking must always start with a check. A forced `<<include>>` between them wouldn't be justified.
- **Not modelled:** Screens, databases, and internal classes are left out, as you asked.

If your coursework expects the Administrator to check availability before blocking a room, you could add `Admin --> UC_View`. I left it out because the requirements don't clearly call for it.
~~~~

Rendered diagram (image, or a link):

---

## 7. Diagram review (Part 4)

| Element | Problem | What I changed |
| --- | --- | --- |
| | | |

**Associations.** Which actor–use-case links did the assistant draw that a person does not actually
trigger? Name them.

**Did any screen, database or internal component appear as a use case or an actor?**

---

## 8. Traceability (Part 5)

Summarise what the table in `requirements/traceability.md` shows:

- Use cases with **no story** behind them:
- Stories with **no use case** they belong to:
- Criteria that test **no rule** from section 1:

**What does the largest gap tell you about the generated requirements?**

---

## 9. Checker runs

Paste the **real terminal output** of both runs. A table with nothing behind it does not count.

```
$ python tests/check_requirements.py
(paste)
```

```
$ python tests/validate_submission.py
(paste)
```

| | PASS | FAIL | ERROR |
| --- | --- | --- | --- |
| `check_requirements.py` | | | |

Commit these numbers were produced at (`git rev-parse --short HEAD`):

**Every FAIL, one line each: what it is and what you decided to do about it.** A FAIL you report and
explain costs you nothing.

**Did you run the checks by hand instead of with Python?** Say so here — it costs nothing, but it
has to be said.

---

## 10. Conclusion (150–200 words)

Answer all three:

1. Which part of the generated requirements was most wrong, and how would you have caught it without
   a checker?
2. What did the assistant get right that would have taken you noticeably longer by hand?
3. You are handing these requirements to someone who will implement them, and you will not be in the
   room. Which single one would you rewrite first, and why?

Be specific. "The AI was useful" is worth nothing; "UC-06 had no story behind it until I wrote
US-07, and the checker is what told me" is worth everything.
