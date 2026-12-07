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
| All seven: priorities "Must / Should / Could" | Rewrote every priority on the High / Medium / Low scale: Must → High, Should → Medium, Could → Low | The task fixes High / Medium / Low; the AI switched to MoSCoW without being asked. The mapping keeps its ranking. | US-01 … US-07 |
| All seven: "US-nn (UC-nn): title" headings | Removed the UC tag and title from the story itself; the link now lives in `traceability.md` and the comment in `use-cases.puml` | One place for traceability, so the two cannot drift apart. The AI also numbered stories in its own order (US-04 is UC-06), which I kept so §3 maps one-to-one onto the original. | US-01 … US-07 |
| US-01 View availability | Rewrote the assumption only | The AI's assumption restated R3 and R4 rather than assuming anything. I replaced it with a real, testable assumption: availability is shown per room for a chosen day. Story sentence kept: real stakeholder, one outcome, reason says why. | US-01 |
| US-02 Book room | Rewrote the assumption | The AI's "one assumption" was the four business rules plus both open-question decisions packed into one sentence. Rules are not assumptions, and the open questions are mine to decide (they now sit in `acceptance-criteria.md`). New assumption: the student picks room, start and end, and a request breaking any rule is refused as a whole with the rule named. | US-02 |
| US-03 Cancel booking | Kept unchanged | Real stakeholder, one outcome, testable. Note: "only before the booking has started" is not in the scenario. I kept it because it is declared as an assumption, not slipped in as a rule, and it is tested in AC-08. | US-03 |
| US-04 Send confirmation | Rewrote "for certain" out of the reason; rewrote the assumption; priority Should → Medium | The assumption said the system sends "no reminders or other messages" — reminders are on the out-of-scope list, and naming them in the requirement puts them back on the table (the checker flags the word too). New assumption: exactly one confirmation per successful booking and one per cancellation, nothing else, and a refused request gets a refusal, not a confirmation (the AI left refused requests undefined). Role stays Student: the system sends the confirmation, but the Student is who it is for. | US-04 |
| US-05 Block room | Replaced the assumption | The AI's assumption ("stays blocked until unblocked") belongs to unblocking, so I moved it to US-06. The question the AI itself flagged at the end of its answer — what happens to bookings already made when a room is blocked — is the one a developer will hit first, so it became this story's assumption: existing bookings stay. | US-05 |
| US-06 Unblock room | Kept the story; merged US-05's old assumption into this one | Kept as its own story rather than merged with US-05: blocking and unblocking are both small, separately testable, and both under UC-04. | US-06 |
| US-07 Review usage | Rewrote the goal, the reason and the assumption; priority Could → Low | "Review how rooms were used" and "in demand / under-used" cannot be tested — nobody can say when it is done. The goal now names the two numbers shown per room (number of bookings, hours booked) for a chosen period. The assumption mentioned "check-in and attendance" — out of scope; even saying they are excluded drags them into the requirement. New assumption: only bookings made in the system count, and cancelled ones are reported separately. | US-07 |
| (no story deleted, none added) | — | The AI's seven stories already covered all six use cases, so I had nothing to delete as invented and no gap to fill. | — |

**Did the assistant invent anything outside the scenario?** Yes, three times, all in assumptions and
not in story sentences: **US-04** named *reminders* (out-of-scope: "SMS, push or reminder notifications
of any kind beyond UC-06"), and **US-07** named *check-in* and *attendance* (out-of-scope: "check-in,
attendance or QR codes"). In each case the AI wrote them as exclusions, but a requirement that says
"no reminders" invites the question "should there be?", so they were removed. The third invention is
milder: **US-03**'s rule that a booking cannot be cancelled once it has started is not in the scenario;
I kept it, declared as an assumption. I checked by reading every line against the out-of-scope list
and then by running `check_requirements.py` on the AI's own wording, whose US-7 check matches the same
words. Its closing "Scope check" paragraph also lists "payments, check-in, … reminders, logins" — it
claims nothing out of scope appears in the same answer that uses two of those words.

**How many stories did you end with, and why that number?** Seven. One story per use case, plus
UC-04 split into block (US-05) and unblock (US-06) because they are two separate actions an
Administrator takes. Merging them would make eight criteria-worthy behaviours live in one story;
adding an eighth story would have meant inventing a goal the scenario does not have.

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
| All: AC1…AC5 restarting in every story | IDs not unique across the file; the scheme is `AC-nn` | Numbered AC-01 … AC-15 across the file | all |
| All: "Then … **And** … **And** …" | Several observable results per criterion, so one test failing does not say which result was wrong | One action → one result per criterion; extra results either dropped or moved to their own criterion | all |
| US-02 AC1 valid booking | "the student sees a confirmation" and "shows as booked" are screen wording; the confirmation belongs to UC-06/US-04, not to booking | Accepted and held for the student; slot no longer offered as free. It stays at exactly 14:00–16:00, so it also proves the R2 boundary: exactly two hours is accepted | AC-01 |
| US-02 AC2 past start (R1) | Fine as a case, but the slot 09:00–10:30 is 1.5 h, so it tests only R1 — good. Kept | Kept, slot moved to 09:30–10:30 and room stated not blocked so only R1 can fail | AC-02 |
| US-02 AC3 too long **or** end before start | Two different invalid inputs under one When, so it is two tests pretending to be one; 2 h 30 min is not a boundary | Split. The R2 boundary case is now 2 h 01 min (09:00–11:01). The reversed-time case was dropped from the criteria (limit of five per story) and kept as an assumption | AC-03 |
| US-02 AC4 overlap (R3) | Good. Kept | Kept, with the result folded into one Then | AC-04 |
| — (missing) | No criterion for touching bookings, the R3 boundary the scenario deliberately leaves open — the AI decided it in an assumption but never tested it | **Added**: a booking 15:00–16:00 next to one ending at 15:00 is accepted | AC-05 |
| US-02 AC5 blocked room (R4) | "for any future slot" is not a concrete test input | Moved to the US-05 set as AC-12 with a concrete slot (10:00–11:00 tomorrow), to make room for AC-05 here | AC-12 |
| US-03 AC1 cancel own booking | "status changes to 'Cancelled'" describes internal state; "sees a confirmation" is screen wording | Booking cancelled, and the slot is offered as free again (observable through UC-01) | AC-06 |
| US-03 AC2 someone else's booking | Good | Kept, one Then | AC-07 |
| US-03 AC3 already started | 10:15 is inside the booking, not at its boundary | Moved "now" to exactly 10:00, the start time, so the assumption "started once the start time is reached" is tested at the edge | AC-08 |
| US-03 AC4 already cancelled | Good | Kept | AC-09 |
| US-03 AC5 room blocked later | "the booking's status changes to Cancelled" is internal; otherwise a good alternative case | Reworded to observable results | AC-10 |
| US-05 AC1 block room | Two results, the second ("any later booking request is refused") is really an R4 test | Split: AC-11 checks the block itself (no slot offered as free); the R4 refusal became AC-12 | AC-11, AC-12 |
| US-05 AC2 existing bookings kept | Good — it matches my US-05 assumption | Kept, second And dropped (AC-12 covers it) | AC-13 |
| US-05 AC3 non-administrator | "a user is logged in with the Student role" — logging in is authentication, which is out of scope; "user" is not one of the two actors | A **Student** (not an Administrator) tries to block; refused, room stays bookable | AC-14 |
| US-05 AC4 already blocked | Good | Kept | AC-15 |
| Assumption 2 / 3 | Both open questions decided by the AI | Reviewed and adopted as my decision (reasons below); they head `acceptance-criteria.md` | — |
| Assumption 1 ("later than the moment the request is sent") | Leaves a start equal to the current minute unclear | Stated explicitly: a start equal to the current minute is refused | — |
| Assumption 8 ("users with the Administrator role") | Role/permission wording leans towards authentication | Reworded: only an Administrator can block; how the system knows who is asking is outside this scenario | — |
| "Rules used" section | Restated R1–R4 with R2 as "can last at most" — harmless | Dropped; the rules live in README §1, so they are not copied | — |

Note on the prompt itself: Prompt 2 says "rooms cannot overlap", which is not what R3 says (two
**bookings for the same room** may not overlap). The AI used the README wording in its rules list, so
this did not cause an error, but a less careful reply could have produced "Room A overlaps Room B".

**The two open questions.** Write your decision and the reason. Either answer is accepted.

| Question | My decision | Why |
| --- | --- | --- |
| A booking ending exactly when another begins — overlap under R3? | allowed | A booking covers its start up to but not including its end, so 10:00–11:00 and 11:00–12:00 share no minute and the room is never used by two groups at once. Refusing it would leave forced gaps in a busy day for no benefit. |
| Is exactly two hours allowed under R2? | allowed | R2 reads "at most two hours", and "at most" includes the limit. A two-hour slot is also the natural slot a student asks for; making it invalid would surprise everyone. |

Both decisions match what the AI proposed in Prompts 1 and 2; I checked the reasoning rather than
taking it, and they are the same decisions this repository's week-04 work already relies on.

**Which invalid or boundary case did the assistant leave out?** Three: (1) the **R3 touching
boundary** — its own assumption said touching bookings are allowed, but no criterion tested it (now
AC-05); (2) the **R2 boundary just over two hours** — it tested 2 h 30 min, far from the edge (now
2 h 01 min in AC-03); (3) the **"has started" boundary** — it tested 10:15, inside the booking, not at
the start minute (now AC-08 at exactly 10:00). It also never wrote a criterion for R1 at the current
minute; that one is settled in the assumptions but not tested, for lack of room in a set of five.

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

Rendered diagram (image, or a link): the revised `requirements/use-cases.puml`, rendered on the
PlantUML web server — [open the SVG](https://www.plantuml.com/plantuml/svg/XLDHZjCm4FttAKRvMP2Q29gsA-rMrK8lWCYM_wdZfjOcTcHFjaG8YKDm1ux0_nw5ap1s4j7kWl1Fx9StppDlndUUq57NrE8ATbwb4hs2KcFbi85Vtxv3qV1_s6BJTXuyTMKFpje6zjO-Q5DnsFt90agopi_0TkHrgO2EYXcTAT7r6HJwCtIi6yIPf4taQCeu-gDwrEgaIZWuLWrn7tZJ4kH1hEq8NjMuJvrghQEiAU7fn-hrBSWZcafvrcBWEWZTEvJg1dRRDszXdSAkI7dpz3C0ymcOZq0-0Va8B2PWEOkVrOWl9_nw15OJi12YLWS2ik1qTIGspIb9sXeXeXjGi5dAq7XwLpRQQ4yE-IH4u785jOBaFmudy4L0i2-s9ld4RW4-ecPNTAsfJo0kzB7qS-fx5eXI8sLQ0tL-JjsYaQh-S-KbDRzGhQry0AweC_ku7MyOg8jpwj1RFcEbaXS9BC-fXJ8bI6iEsZKONBmeQoM-2Z7w2Mcw6Kfz1ioV0xaG5wvF-EBly5Bm5Bt80tHe2dU8HtJVnm7rlIVLXDJQq3bx09oS2xuWptbmiuxnCnRr5ipuHe8SUc-bng1uqdIC3o5EQPPjXXcxWVLQ6rbpEPkDY0FxZt_YZXCEp_St). Checked in the browser: it renders with no syntax error and
shows the two actors, the six use cases and the two «include» arrows.

![Use-case diagram](https://www.plantuml.com/plantuml/svg/XLDHZjCm4FttAKRvMP2Q29gsA-rMrK8lWCYM_wdZfjOcTcHFjaG8YKDm1ux0_nw5ap1s4j7kWl1Fx9StppDlndUUq57NrE8ATbwb4hs2KcFbi85Vtxv3qV1_s6BJTXuyTMKFpje6zjO-Q5DnsFt90agopi_0TkHrgO2EYXcTAT7r6HJwCtIi6yIPf4taQCeu-gDwrEgaIZWuLWrn7tZJ4kH1hEq8NjMuJvrghQEiAU7fn-hrBSWZcafvrcBWEWZTEvJg1dRRDszXdSAkI7dpz3C0ymcOZq0-0Va8B2PWEOkVrOWl9_nw15OJi12YLWS2ik1qTIGspIb9sXeXeXjGi5dAq7XwLpRQQ4yE-IH4u785jOBaFmudy4L0i2-s9ld4RW4-ecPNTAsfJo0kzB7qS-fx5eXI8sLQ0tL-JjsYaQh-S-KbDRzGhQry0AweC_ku7MyOg8jpwj1RFcEbaXS9BC-fXJ8bI6iEsZKONBmeQoM-2Z7w2Mcw6Kfz1ioV0xaG5wvF-EBly5Bm5Bt80tHe2dU8HtJVnm7rlIVLXDJQq3bx09oS2xuWptbmiuxnCnRr5ipuHe8SUc-bng1uqdIC3o5EQPPjXXcxWVLQ6rbpEPkDY0FxZt_YZXCEp_St)

---

## 7. Diagram review (Part 4)

| Element | Problem | What I changed |
| --- | --- | --- |
| `actor "Administrator" as Admin`, and every link written `Admin --> …` | The alias hides the actor's name in every association line. I tested it: adding `Admin --> UC_Confirm` (a wrong association) to the AI's file still gives PU-6 PASS, while `Administrator --> UC_Confirm` gives PU-6 FAIL. So with the alias, a wrong Administrator link would pass the checker silently. | Declared `actor Administrator` with no alias and wrote the links with the full name |
| Use-case aliases `UC_View`, `UC_Book`, `UC_Confirm` … | Do not match the fixed `UC-nn` scheme, so the diagram cannot be traced to UC-01 … UC-06 by ID | Aliases `UC01` … `UC06`, plus a trace comment naming the story behind each use case |
| Boundary title "Smart Campus Study Room Booking System" | Not the scenario's name (it adds "System") | "Smart Campus study room booking" |
| `skinparam packageStyle rectangle`, `skinparam actorStyle awesome`, diagram name after `@startuml` | Presentation only, not part of the model | Removed |
| `Student/Admin` associations (5 links) | Checked each against the actor table: Student → View availability, Book room, Cancel booking; Administrator → Block or unblock room, Review usage. All justified. | Kept |
| Send confirmation with no actor, reached by `<<include>>` from Book room and Cancel booking | Correct: UC-06 says the **system** confirms a booking or a cancellation, so it happens every time and no person starts it | Kept |
| Its closing suggestion "you could add `Admin --> UC_View`" | No story says the Administrator views availability; the scenario gives the Administrator two functions only | Not added | |

**Associations.** Which actor–use-case links did the assistant draw that a person does not actually
trigger? Name them.

None in this run. The two traps the README points at did not happen: **UC-05 Review usage** is
connected to the Administrator only, and **UC-06 Send confirmation** has no actor at all — the AI
reached it through `<<include>>` from UC-02 and UC-03 and said so in its explanation. I am recording
that honestly rather than inventing a wrong link. The association problem I did find is in how the
links were written: the `Admin` alias makes every Administrator association invisible to the
checker's PU-6 test, which I demonstrated by adding a deliberately wrong `Admin --> UC_Confirm` line
(PASS) and the same line with the real name (FAIL). The one association the AI offered but did not
draw, Administrator → UC-01 View availability, I rejected for having no story behind it.

**Did any screen, database or internal component appear as a use case or an actor?** No. Two
actors, six use cases, one boundary; no screen, database, server or class. Checked by reading and by
PU-5 on the AI's original file (PASS).

---

## 8. Traceability (Part 5)

Summarise what the table in `requirements/traceability.md` shows:

- Use cases with **no story** behind them: none. UC-04 has two (US-05, US-06); every other use case has one.
- Stories with **no use case** they belong to: none.
- Criteria that test **no rule** from section 1: AC-06, AC-07, AC-09, AC-10 (cancelling), AC-11, AC-13, AC-14, AC-15 (blocking). They test my declared assumptions and the use cases' own behaviour, not R1–R4. The rules are tested by AC-01 (R2 boundary), AC-02 (R1), AC-03 (R2), AC-04 (R3), AC-05 (R3 boundary) and AC-12 (R4). AC-08 tests the US-03 assumption, not a rule.
- Use cases with **no criteria**: UC-01, UC-05, UC-06, and the unblock half of UC-04 (US-06).

**What does the largest gap tell you about the generated requirements?** The largest gap is UC-06
Send confirmation: it has a story (US-04) but no criterion, and the AI-generated criteria actually
*hid* that gap — US-02 AC1 and US-03 AC1 both said "the student sees a confirmation", which looked like
coverage but tested a screen, not the function. Once I removed the screen wording, it was clear that
nothing proves a confirmation is ever sent, sent once, or not sent for a refused request. The AI
covers every use case with a sentence, but a sentence is not a test: coverage by stories was 6/6 and
coverage by criteria is only 2.5/6, because the task picks three stories and the AI never pushed back
on which three.

---

## 9. Checker runs

Paste the **real terminal output** of both runs. A table with nothing behind it does not count.

```
$ python tests/check_requirements.py
PASS   US-1  user-stories.md         no placeholders left
PASS   US-2  user-stories.md         7 stories, IDs US-01…US-07
PASS   US-3  user-stories.md         every story has the required sentence shape
PASS   US-4  user-stories.md         every story has a priority
PASS   US-5  user-stories.md         every story declares an assumption
PASS   US-6  user-stories.md         only Student and Administrator appear as roles
PASS   US-7  user-stories.md         nothing from the out-of-scope list appears
PASS   AC-1  acceptance-criteria.md  no placeholders left
PASS   AC-2  acceptance-criteria.md  three sections, all naming real stories: US-02, US-03, US-05
PASS   AC-3  acceptance-criteria.md  every section has 3 to 5 uniquely numbered criteria
PASS   AC-4  acceptance-criteria.md  all 15 criteria are complete Given/When/Then
PASS   AC-5  acceptance-criteria.md  every section covers an invalid or boundary case
PASS   AC-6  acceptance-criteria.md  8 assumptions listed before the criteria
PASS   AC-7  acceptance-criteria.md  both open questions are settled in the assumptions
PASS   PU-1  use-cases.puml          valid PlantUML block, no placeholders
PASS   PU-2  use-cases.puml          exactly two actors: Student, Administrator
PASS   PU-3  use-cases.puml          all six use cases present
PASS   PU-4  use-cases.puml          system boundary present
PASS   PU-5  use-cases.puml          no screens, databases or internal components
PASS   PU-6  use-cases.puml          no unjustified actor associations found
PASS   TR-1  traceability.md         all six use cases have a row
PASS   TR-2  traceability.md         every ID in the table resolves
PASS   TR-3  traceability.md         every story appears in the table
------------------------------------------------------------------------
23 PASS · 0 FAIL · 0 ERROR   (23 checks)
Shape is clean. This says nothing about whether the requirements are good.
```

```
$ python tests/validate_submission.py
submission.yml — submission.yml
------------------------------------------------------------------------
PASS   schema                                    1
PASS   week                                      03
PASS   student.name                              Asoev Muhammadjon
PASS   student.student_id                        25B032394
PASS   student.github                            asoevmuhammadjon8-cpu
PASS   assistant.tool                            Claude
PASS   assistant.model                           claude-opus-5-5 (Claude Opus 5.5)
PASS   counts.user_stories                       7
PASS   counts.acceptance_criteria_sets           3
PASS   checker                                   23 PASS · 0 FAIL · 0 ERROR
NOTE   checker                                   you are claiming a clean run — it will be re-run at your commit, so make sure it is true
PASS   checker.commit                            302fee0
PASS   assumptions.overlap_touching_bookings     allowed
PASS   assumptions.exactly_two_hours             allowed
PASS   traceability.use_cases_not_covered        []
PASS   traceability.stories_not_traced           []
NOTE   traceability                              you are claiming full coverage in both directions — that is rare on a first pass, and it is checked
PASS   review_findings                           7 findings
PASS   review_findings[1]                        US-04 and US-07 assumptions named reminders, check-in and at…
PASS   review_findings[2]                        US-07 Review usage was untestable (in demand / under-used); …
PASS   review_findings[3]                        All seven stories US-01 to US-07 used Must/Should/Could inst…
PASS   review_findings[4]                        AC-05 added: the AI decided touching bookings are allowed un…
PASS   review_findings[5]                        AC-14 rewritten: the AI's 'user logged in with the Student r…
PASS   review_findings[6]                        UC-06 Send confirmation has a story (US-04) but no criterion…
PASS   review_findings[7]                        Diagram alias Admin made every Administrator association to …
FAIL   honesty.can_explain_everything_submitted  answer yes or no
PASS   honesty.ai_usage_disclosed                yes
------------------------------------------------------------------------
24 PASS · 1 FAIL · 0 ERROR · 2 note
Fix the FAIL and ERROR lines above, then run this again before you push.
```

| | PASS | FAIL | ERROR |
| --- | --- | --- | --- |
| `check_requirements.py` | 23 | 0 | 0 |

Commit these numbers were produced at (`git rev-parse --short HEAD`): `302fee0`. No file under
`requirements/` changes after that commit, so a re-run at any later commit on this branch gives the same
numbers. Both runs used Python 3 from inside `week-03/`.

**Every FAIL, one line each: what it is and what you decided to do about it.** A FAIL you report and
explain costs you nothing.

- `check_requirements.py`: no FAIL.
- `validate_submission.py` — `honesty.can_explain_everything_submitted`: left empty on purpose. The
  whole lab was carried out by a Claude agent at my request (see `AI_USAGE.md`), so only I can say
  whether I can explain everything; I answer it after reading the submission, and if the answer
  changes this line, the validator run above is re-run and re-pasted.
- Two NOTE lines, not failures: the clean checker run (it is true at `302fee0`), and full coverage in
  both directions. Full coverage is true *by stories* — every use case has a story and every story a
  use case. It is **not** true by criteria: UC-01, UC-05, UC-06 and the unblock half of UC-04 have no
  criteria (§8, `traceability.md`). The YAML fields only ask about stories, so they stay empty.
- Before the review, the same checker run on the AI's own stories gave US-4 FAIL (Must/Should/Could
  priorities) and US-7 FAIL (attendance, check-in, maintenance, payment, reminder, waiting list — the
  last four from its own "Scope check" paragraph). Both are fixed and explained in §3.

**Did you run the checks by hand instead of with Python?** No, both ran with Python.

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

*Drafted by the Claude agent that carried out the lab (see `AI_USAGE.md`).*

1. The most wrong part was the acceptance criteria's boundaries. The AI decided in its own
assumptions that touching bookings are allowed, then never tested it, and it tested R2 at 2 h 30 min
instead of 2 h 01 min. The checker passed all of that. I caught it without the checker by asking, for
each rule, "what is the smallest input that breaks it?" and finding no criterion for that input (AC-03,
AC-05, AC-08 now).

2. It got coverage right fast: seven stories that already mapped onto all six use cases, and a diagram
with no actor on UC-06 Send confirmation and only the Administrator on UC-05 Review usage. Working out
those associations by hand, and spotting the existing-bookings question for US-05, would have taken
noticeably longer.

3. I would rewrite US-04 first. UC-06 is the only function no person starts, and nothing tests it: no
criterion says a confirmation is sent, sent once, or not sent for a refused booking. A developer would
have to guess, and the AI's "student sees a confirmation" made the gap look covered.
