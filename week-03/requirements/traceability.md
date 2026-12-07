# Traceability — use cases → stories → criteria

One row per use case. All six rows stay, even the ones with nothing behind them: an empty cell is a
finding you report, not a failure you hide. Use real IDs, comma-separated; write `none` where there
is nothing.

| Use case | Stories (US-nn) | Criteria (AC-nn) | Gap? |
| --- | --- | --- | --- |
| UC-01 View availability | US-01 | none | Gap: no criteria. AC-01, AC-06, AC-10 and AC-11 check availability only as a side effect. |
| UC-02 Book room | US-02 | AC-01, AC-02, AC-03, AC-04, AC-05, AC-12 | No gap. AC-12 sits under US-05 but tests a booking refused under R4. |
| UC-03 Cancel booking | US-03 | AC-06, AC-07, AC-08, AC-09, AC-10 | No gap. |
| UC-04 Block or unblock room | US-05, US-06 | AC-11, AC-13, AC-14, AC-15 | Partial gap: blocking is tested, unblocking (US-06) has no criteria. |
| UC-05 Review usage | US-07 | none | Gap: no criteria. |
| UC-06 Send confirmation | US-04 | none | Gap: no criteria; no criterion checks that a confirmation is sent. |

**Stories that belong to no use case:** none

**What the gaps tell you:** Every use case has a story, but only the three selected stories have criteria, so UC-01, UC-05, UC-06 and the unblock half of UC-04 are untested; UC-06 is the most serious, because it is the one function no person starts and nothing yet proves it happens.
