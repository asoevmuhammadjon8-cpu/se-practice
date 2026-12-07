# Week 04 — Lab report: Modeling the System with UML

> The single worksheet for this lab. Fill in every section. **Do not delete, rename or renumber
> the headings** — the checker and the grader find your work by them. Replace every `<...>`
> placeholder; a row that still contains `<...>` counts as empty.

---

## 1. Setup

| Field | Value |
| --- | --- |
| Name | Asoev Muhammadjon |
| Group | (fill in) |
| AI assistant | Claude: one fresh chat session for Tasks 1–3 and a second, new session for the critique (see AI_USAGE.md) |
| Exact model | claude-opus-5-5 (Claude Opus 5.5), frozen for the whole lab |
| Renderer | PlantUML web server (www.plantuml.com/plantuml), SVG output |
| Behaviour diagram | sequence |
| Stories used | the reference set from README §3 (this repository has no week-03 branch, so there is no reviewed Week 03 set) |

All work was done after the class session, on 2026-12-07, so no commit was made in class (see §10 and the PR).

---

## 2. Prompts as sent

Paste every prompt **exactly as you sent it**, in the order you sent it, one code block each. The
AI's first replies are saved as files in `models/original/` — do not paste them here.

The first message of the drafting chat was the whole of `models/approved-stories.md` followed by:
`This is the Smart Campus scenario, its rules R1-R4 and my approved user stories. I will ask you for several UML diagrams in PlantUML. Use only this scenario. Wait for my first request.`

### 2.1 Task 1 — use-case prompt

```text
Using the supplied scenario and approved stories, generate PlantUML for a use-case diagram. Include Student and Administrator outside a named system boundary. Model their goals, show justified associations, and list assumptions. Use include or extend only with a clear reason.
```

### 2.2 Task 2 — class prompt

```text
Create a UML domain class diagram in PlantUML for Smart Campus. Start with Student, Room, and Booking. Add attributes, appropriate operations, and association multiplicities. Add other classes only when requirements justify them. Explain each relationship and list assumptions. Avoid unjustified inheritance or composition.
```

### 2.3 Task 3 — behaviour prompt (3A sequence or 3B activity)

```text
Generate PlantUML for Book room. Use Student, BookingService, and BookingRepository lifelines. Validate the supplied rules, then attempt the reservation. Show a successful confirmation and an unavailable-room alternative using alt. Label messages and replies. Explain new design components and all assumptions.
```

### 2.4 Focused correction prompts (if you sent any)

```text
none - every correction was made by hand in models/*.puml
```

### 2.5 Critique prompt

```text
Compare my diagrams with the requirements. Identify missing rules, inconsistent names, and unjustified elements. Cite each issue and propose a specific correction.
```

---

## 3. Task 1 — use-case review

**Assumptions the AI listed:** (1) users are already identified, so "own booking" is known; login and registration are not modelled · (2) the confirmation (R4) is shown as the result of booking, not as a separate notification · (3) blocking a room does not cancel its existing bookings · (4) Administrators do not book, view availability or cancel · (5) no secondary actors (no payment, calendar or e-mail system) · (6) no generalization between Student and Administrator. It did **not** mention the touching-bookings question for R2.

At least **two** findings. A finding names the element, the problem and the rule or story that proves it is a problem.

| # | Element | Problem | Rule or story | Fix |
| --- | --- | --- | --- | --- |
| 1 | Use case `Book study room` | The name differs from the scenario ("book a room") and from Task 3, which models `Book room`. The same goal would have two names across the diagrams. | Scenario sentence; US-01; Task 3 prompt | Renamed to `Book room`. The same name is used in §7 and the sequence diagram. |
| 2 | Note on `Block room` labelled "US-04 / US-05" | One note covers two use cases. `Unblock room` has no trace of its own, and the note's text ("accepts no new bookings") describes blocking only. | US-05 | Split the note: `Block room` → US-04, R3; `Unblock room` → US-05, "R3 no longer applies". |
| 3 | `View room availability` and `Review room usage` | Neither has a story reference in the diagram. Only Book, Cancel and Block are traced. | US-02, US-06 | Added a note to each with its story ID. US-02's note also says that viewing is not a required step of booking. |
| 4 | Note on `Book room` (R2 line) | The note says "no overlap with active bookings" but does not decide whether touching slots (12:00 end, 12:00 start) overlap. The AI's assumption list skips the question entirely. | R2; README §3 (undecided, must be declared) | Added "touching slots do NOT overlap (assumption A1)" to the R2 line. |
| 5 | Assumption 3 (blocking keeps bookings) | It is stated only in the chat prose, not in the diagram, so a reader of `use-case.puml` cannot see what R3 does to existing bookings. | R3; US-04 | Added "Existing bookings are kept (assumption A2)" to the `Block room` note. |

---

## 4. Task 2 — class diagram review

### 4.1 Relationships, read both ways

One row per association in your **revised** class diagram.

| Association | Read left → right | Read right → left | Multiplicities |
| --- | --- | --- | --- |
| Student — Booking (`makes`) | One student makes 0..* bookings (none yet, or many over time). | Each booking belongs to exactly 1 student, which is what makes "cancel your **own** booking" (US-03) checkable. | Student 1 / Booking 0..* |
| Room — Booking (`is reserved by`) | One room is reserved by 0..* bookings (a new room has none). | Each booking is for exactly 1 room, which R2 ("same room") needs. | Room 1 / Booking 0..* |
| Booking — Confirmation (`produces`) | One booking produces exactly 1 confirmation. Only successful bookings are stored, and R4 gives each of them a confirmation. | Each confirmation belongs to exactly 1 booking. A confirmation cannot exist without the booking it confirms. | Booking 1 / Confirmation 1 |

### 4.2 Constraints the multiplicities cannot show

- R2: a `note right of Booking`: "no two ACTIVE bookings of the same room overlap", with half-open intervals `[start, end)` (A1), and CANCELLED bookings never count. It uses `Booking.status`, `start`, `duration` and the derived `/end`.
- R1: the same note: `start > now` at creation and `0 < duration <= 2 h`. It is checked once, at creation.
- R3: a `note left of Room`: a new booking is rejected while `blocked = true`; `block()` keeps existing bookings (A2); `isAvailable()` = not blocked **and** no ACTIVE overlap.
- R4: a `note bottom of Confirmation`: created only for a successful booking.
- US-03: a `note right of Student`: `cancelBooking(b)` has the precondition `b.student = this`, then calls `b.cancel()`.

### 4.3 Assumptions

- A1: Touching bookings do **not** overlap. Intervals are half-open `[start, end)`, so 10:00–12:00 and 12:00–13:00 can both be ACTIVE for the same room. The scenario does not decide this, and A1 is not part of R1–R4.
- A2: Blocking a room **keeps** its existing bookings. R3 speaks only of *new* bookings, so `block()` changes only the `blocked` flag. Cancelling bookings would be a new rule that no story asks for.
- A3: A confirmation has a code and the time it was issued (`confirmationCode`, `issuedAt`). R4 only says that a confirmation is produced; these two attributes are what a student can be shown (critique C1).
- A4: "Usage" (US-06) means the ACTIVE bookings of a room over a period. Cancelled bookings are not counted as use.
- A5: Cancelling sets `status = CANCELLED` and keeps the record instead of deleting it. This is how R2's word *active* is represented.
- A6: Only successful bookings are stored. A rejected request leaves no Booking and no Confirmation.

### 4.4 Findings

| # | Element | Problem | Rule or story | Fix |
| --- | --- | --- | --- | --- |
| 1 | `Booking ..> BookingStatus` | A dependency arrow with no multiplicities, duplicating what the attribute `status : BookingStatus` already says. It adds a line to the domain model that carries no requirement. | Notation; CL3 (multiplicity at both ends of every relation) | Removed. The enum stays as the attribute's type. |
| 2 | `Room.book(student, start, duration) : Booking` | The reservation decision sits in `Room`, but the Task 3 sequence has `BookingService` / `BookingRepository` make it. The same R1–R3 decision lives in two places, and the AI admits the mismatch in its own Task 3 reply. | US-01; R1–R3; consistency with the sequence | Removed `book()`. Added `isBlocked()`, the domain operation the R3 check reads. |
| 3 | R2 note on `Booking` | The note says ACTIVE bookings may not overlap but never defines overlap, so `overlaps()` could treat 12:00/12:00 either way. | R2; README §3 | Added half-open `[start, end)` and the touching example (A1). |
| 4 | R3 note on `Room` | It says what happens to a new booking but not to existing ones when `block()` is called. | R3; US-04 | Added "block() keeps existing bookings (A2)". |
| 5 | `Student.name` | No story reads or shows a student's name. Identity needs only `studentId`; registration is out of scope. | Out-of-scope list; US-01–US-06 | Removed (after critique C2). `Room.name` stays, because US-02 lists rooms for a student to choose. |
| 6 | `Booking "1" -- "1" Confirmation` | Checked, not changed. Read both ways it is right only because rejected requests are never stored. | R4; A6 | Kept, and A6 is declared so the 1 on the Confirmation end is justified. |

---

## 5. Task 3 — behaviour diagram review

**Option chosen and why:** 3A sequence. Its three lifelines make the *order* of the checks and the place of the save visible, which is where I expected (and found) the AI's main defect: a check-then-save race.

**Design components added beyond the domain model:** `BookingService`: the application service for US-01. It receives `bookRoom(...)`, checks R1 itself, reads the room for R3, asks for the reservation and issues the confirmation (R4). `BookingRepository`: the storage component. It loads a room (`findRoom`) and makes the reservation atomically (`tryCreate`): it re-checks R3, checks R2 against ACTIVE bookings and saves only if both hold. Neither is a domain class, so neither appears in `class.puml`.

| # | Element | Problem | Rule or story | Fix |
| --- | --- | --- | --- | --- |
| 1 | `hasActiveOverlap(...)` followed by `save(new Booking(...))` | The R2 check and the save are two separate repository calls. Two students can both get `overlap = false` and both be saved, giving two overlapping ACTIVE bookings. The AI's own assumption 3 says the two run as one atomic step, but the diagram shows the opposite. | R2; US-01 | Replaced with one call, `tryCreate(studentId, roomId, start, duration)`, which checks the overlap and saves in one step. Its reply decides the `alt` branch: `created` / `unavailable`. |
| 2 | `alt room.blocked = false and overlap = false` / `else ... (R3) or ... (R2)` | R3 and R2 are merged into one guard, so the student gets one `roomUnavailable(reason)` whatever failed. The overlap query is also sent for a room that is already blocked. | R3, R2; US-01 (the student should know why) | R3 now has its own `break room blocked (R3)` straight after `findRoom`, with the reply "room is blocked (R3)". R2 is decided by `tryCreate`. |
| 3 | Message labels `validateSlot(...)\n[R1: ...]` and `createConfirmation(...)\n[R4]` | Square brackets typed inside labels. The course convention says typed brackets can be read as a hyperlink and eat a word. | PlantUML conventions table (README §4) | Brackets replaced by parentheses: `(R1: start > now, 0 < duration <= 2 h)`, `(R4)`. |
| 4 | `Service -> Service : end = start + duration` | An assignment drawn as a message is not an interaction. `end` is already the derived attribute `/end` in the class diagram. | Consistency with `class.puml` (`/end = start + duration`) | Removed. |
| 5 | `database "BookingRepository"` | Drawn with the database symbol, but the repository is a design component that hides storage, not the database itself. | Task 3 prompt ("BookingRepository lifeline") | Changed to `participant`. |
| 6 | `tryCreate` after the critique (A3 in §6) | Between `findRoom` and `tryCreate` an administrator could block the room, and the booking would still be saved. That breaks R3. | R3; US-04 | `tryCreate` now re-checks "room still not blocked (R3)" atomically. The early `break` stays as a fast, clearly labelled path. |

---

## 6. AI critique

Run the critique prompt once, on all your revised diagrams together. At least **three** rows. A
critique is another claim to evaluate, not a verdict: reject what is wrong and say why.

| # | Issue the AI raised | Element it cited | Verdict | Why |
| --- | --- | --- | --- | --- |
| 1 | A1: "free" is never defined, so US-02 could list a blocked room that Book room then rejects | `use-case.puml` US-02 note; `Room.isAvailable(start, end)` | accept | True: `isAvailable` was unspecified. Defined it in the Room note as "not blocked (R3) and no ACTIVE overlap (R2)", and the US-02 note now says the same. |
| 2 | A2: "own bookings only" (US-03) appears only in the use-case note; `cancelBooking(booking)` accepts any booking | `Student.cancelBooking` | accept | Added a precondition note `pre b.student = this (US-03)`. I did not add its extra "status = ACTIVE" precondition, because no story says it. |
| 3 | A3: R3 is checked outside the atomic step, so a room blocked between `findRoom` and `tryCreate` still gets the booking | `sequence.puml` `findRoom` / `tryCreate` | accept | A real race, the same kind I had fixed for R2. `tryCreate` now re-checks R3 atomically (§5 finding 6). |
| 4 | A4: show the R3 check as `Service -> Room : isBlocked()` with a `room : Room` lifeline | `sequence.puml` R3 break | reject | The Task 3 prompt fixes the lifelines as Student, BookingService and BookingRepository. R3 is already visible as `findRoom` → `room`, a guard named R3 and a labelled reply. A fourth lifeline would change the assignment, not fix a rule. |
| 5 | A5: "usage" (US-06) does not say whether cancelled bookings count | `Room.getUsage`; US-06 note | accept | Declared assumption A4 (ACTIVE bookings only) in the Room note and the US-06 note. |
| 6 | A6: assumptions A1 and A2 are used in the diagrams but defined nowhere | `use-case.puml`, `class.puml` notes | accept | Both are defined in §4.3 and in `submission.yml`. No diagram change was needed: the notes already state the decision in words. |
| 7 | B1: the class diagram says Booking produces the Confirmation, but the sequence has the service create it, and between save and confirmation a booking has none (breaks 1–1) | `Booking "1" -- "1" Confirmation`; `issueConfirmation` | reject | The domain association describes the lasting link between a booking and its confirmation, not which component constructs it. A design-level service creating a domain object is normal. The moment between save and confirmation is inside one request, not a state anyone can observe. |
| 8 | B2: add BookingService/BookingRepository to the class diagram as classes with service / repository stereotypes | `class.puml` | reject | The handout and README forbid Service/Repository classes in the domain model (check CL6). They are explained in §5 as design components instead. |
| 9 | B3: two places to cancel, `Student.cancelBooking` and `Booking.cancel` | `class.puml` | accept | Kept both and said how they relate in the Student note: ownership check first, then `b.cancel()` sets CANCELLED. |
| 10 | B4: one message name for two rejections; use `bookingRejected(reason)` everywhere | `sequence.puml` replies | reject | The split is deliberate. `bookingRejected` means the request itself is invalid (R1). `roomUnavailable` means the room cannot take it (R3, R2), which is the "unavailable-room alternative" the prompt asks for. The reason string still names the rule. |
| 11 | C1: `confirmationCode` and `issuedAt` are required by nothing | `Confirmation` | accept | Kept the attributes but declared them as assumption A3 rather than letting them pass as requirements. |
| 12 | C2: `Student.name` and `Room.name` are required by nothing | `class.puml` | accept | Removed `Student.name`. Kept `Room.name`: a student chooses a room from the availability list (US-02). |
| 13 | C3: redundant note line "status is of type BookingStatus" | `class.puml` Booking note | accept | Deleted; the attribute already declares its type. |
| 14 | C4: the template instructions are still at the top of `approved-stories.md` | `approved-stories.md` | reject | That block is the course's provided text. The "Source of this set" line, the only part I was asked to change, is filled in. The checker reads only the story IDs. |

---

## 7. Consistency table

One row for each of **R1–R4**, then one row for **every use case in your revised use-case
diagram**, spelled exactly as in the diagram, with the story ID it traces to.

| Requirement / story | Use case | Classes | Behaviour element |
| --- | --- | --- | --- |
| R1 | Book room | `Booking.start`, `Booking.duration`, `/end`; R1 note on Booking | message 2 `validateTimeRange(start, duration) (R1: ...)` and `break time range invalid (R1)` → `bookingRejected("invalid time range (R1)")` |
| R2 | Book room | `Booking.status`, `start`, `/end`, `overlaps()`; R2 note on Booking (half-open, A1) | `tryCreate(...)` (no ACTIVE overlap, saves only if none) → `else unavailable` → `conflict (... R2 ...)` |
| R3 | Book room | `Room.blocked`, `Room.isBlocked()`; R3 note on Room (A2) | `findRoom(roomId)` → `break room blocked (R3)` → `roomUnavailable("room is blocked (R3)")`; re-checked inside `tryCreate` |
| R4 | Book room | `Confirmation` (`confirmationCode`, `issuedAt`); `Booking 1 -- 1 Confirmation`; R4 note | `alt created` → `issueConfirmation(booking) (R4)` → `bookingConfirmed(confirmation)` |
| US-01 | Book room | Student, Room, Booking, Confirmation | the whole sequence: `bookRoom(...)` → `bookingConfirmed(confirmation)` or a rejection |
| US-02 | View room availability | Room (`isAvailable(start, end)`, `name`), Booking | not in the behaviour diagram (not a step of Book room) |
| US-03 | Cancel own booking | Student (`cancelBooking`, ownership note), Booking (`cancel()`, `status`) | not in the behaviour diagram; a CANCELLED booking is excluded by `tryCreate`'s "ACTIVE" check |
| US-04 | Block room | Room (`blocked`, `block()`) | the R3 `break` and the R3 re-check in `tryCreate` |
| US-05 | Unblock room | Room (`blocked`, `unblock()`) | the same R3 check, which passes again after `unblock()` |
| US-06 | Review room usage | Room (`getUsage(from, to)`), Booking (`status`, A4) | not in the behaviour diagram |

No Administrator class: no story stores administrator data, so Administrator stays an actor.

---

## 8. Change log

At least **three** rows, and at least one for each required diagram (use case, class, your
behaviour diagram). "Before" is what the AI produced; "After" is what you submitted.

| # | Diagram | Before (AI's original) | After (your revision) | Reason |
| --- | --- | --- | --- | --- |
| 1 | use case | `usecase "Book study room" as UC_Book` | `usecase "Book room" as UC_Book` | One name across diagrams; scenario and Task 3 say "Book room" (§3 #1) |
| 2 | use case | one note "US-04 / US-05" on Block room; no note on View, Unblock or Review | one note per use case: US-01…US-06; A1 on Book room, A2 on Block room | every use case traces to its story; assumptions visible (§3 #2–#5) |
| 3 | class | `Booking ..> BookingStatus` | removed | relation without multiplicities, duplicate of the attribute type (§4.4 #1) |
| 4 | class | `Room.book(student, start, duration) : Booking` | removed; `Room.isBlocked() : Boolean` added | the reservation is made by BookingService/Repository in the sequence; one place for the decision (§4.4 #2) |
| 5 | class | R2 note without an overlap definition; R3 note silent on existing bookings | R2 note with half-open `[start, end)` (A1); R3 note with A2, `isAvailable` and `getUsage` definitions; Student ownership note | R2, R3, US-02, US-03, US-06; critique A1, A2, A5, B3 |
| 6 | class | `Student.name : String`; note line "status is of type BookingStatus" | removed | no story needs them (critique C2, C3) |
| 7 | sequence | `hasActiveOverlap(...)` then `save(new Booking(...))`, two calls | one atomic `tryCreate(studentId, roomId, start, duration)`, re-checking R3 and checking R2 | check-then-save race breaks R2; critique A3 extends it to R3 (§5 #1, #6) |
| 8 | sequence | `alt room.blocked = false and overlap = false` / `else ... (R3) or ... (R2)` | `break room blocked (R3)` after `findRoom`, then `alt created` / `else unavailable` | one decision per rule; the student learns which rule failed (§5 #2) |
| 9 | sequence | labels with `[R1: ...]`, `[R4]`; `end = start + duration` self-message; `database` symbol | parentheses; assignment removed; `participant` | PlantUML convention; not an interaction; repository is not a database (§5 #3–#5) |

---

## 9. Checker output

Paste the complete output of `python tests/check_models.py`, then explain **every FAIL you are
keeping**. The same IDs go in `submission.yml` under `checker.kept_fails`. A FAIL you report and explain costs you nothing. One you hide costs the whole criterion.

```text
Week 04 structural check - shape only, never quality

UC1  PASS  Student and Administrator declared
UC2  PASS  named system boundary: "Smart Campus Study Room Booking System"
UC3  PASS  all actors declared outside the boundary
UC4  PASS  all scenario goals present (6 use cases)
UC5  PASS  no actor is associated with a confirmation use case
UC6  PASS  actor responsibilities match the scenario
UC7  PASS  use cases are goals, not screens or components
UC8  PASS  every include / extend / generalization carries a ' why: comment (or there are none)
UC9  PASS  revised diagram differs from the AI's original
CL1  PASS  Student, Room and Booking present
CL2  PASS  Booking is associated with Student and with Room
CL3  PASS  every association has multiplicities at both ends
CL4  PASS  1 student / 1 room per booking, 0..* bookings per student and per room
CL5  PASS  every inheritance / composition / aggregation carries a ' why: comment (or there are none)
CL6  PASS  only domain concepts in the class diagram
CL7  PASS  attributes needed by R1-R3 are present
CL8  PASS  a note states R2 (no overlapping active bookings)
SQ1  PASS  Student, BookingService and BookingRepository lifelines present
SQ2  PASS  alt block with a guard on every branch (2 branches)
SQ3  PASS  validation happens before creation
SQ4  PASS  nothing is saved on a failure branch
SQ5  PASS  every message is labelled
SQ6  PASS  R1 (time range) is visible - checked or stated as a precondition
SQ7  PASS  R3 (blocked room) is visible
FI1  PASS  the AI's original output is kept for every diagram
FI2  PASS  a rendered image for every diagram
LR1  PASS  §1 setup filled (tool and model recorded)
LR2  PASS  5 prompts pasted in §2
LR3  PASS  5 use-case findings in §3
LR4  PASS  §4 relationships read both ways, 6 assumption(s) declared
LR5  PASS  6 behaviour-diagram findings in §5
LR6  PASS  14 critique issues with a verdict
LR7  PASS  9 change-log rows covering all three diagrams
CS1  PASS  6 approved stories
CS2  PASS  §7 traces R1-R4 into the diagrams
CS3  PASS  every use case traces to an approved story
CS4  PASS  every lifeline is a domain class or an explained design component

SUMMARY pass=37 fail=0 error=0
A FAIL you report and explain in lab-report.md §9 costs you nothing. One you hide costs the criterion.
```

**FAILs I am keeping, and why:** none.

---

## 10. Conclusion (120–180 words)

The AI got the sequence diagram most wrong. It checked R2 with `hasActiveOverlap` and then saved with a separate `save` call, while its own assumption 3 claimed the two were atomic. Two students asking for 10:00–11:00 in the same room at the same moment would both see `overlap = false`, and both bookings would be stored. That breaks R2, and it is the error that would have reached the code unreviewed, because each call on its own looks correct. It also merged R3 and R2 into one `alt` guard, so a student could not tell a blocked room from a taken slot. In the class diagram it put `book()` on `Room` while the sequence used `BookingService`, so one decision lived in two places. The critique found what I missed: R3 had the same race between `findRoom` and `tryCreate`, and `isAvailable` was never defined. It was wrong to ask for service-stereotype classes in the domain model (CL6) and to add a `Room` lifeline that the Task 3 prompt does not allow.
