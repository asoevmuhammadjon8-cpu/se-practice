import unittest
from booking import can_book

# Base input for every test unless the test says otherwise (README Part 3).
NOW = 540
BASE = [(600, 660)]


class BookingTests(unittest.TestCase):
    # ---- the six table cases --------------------------------------------

    def test_touching_end_is_allowed(self):
        result = can_book(660, 720, 540, False, [(600, 660)])
        self.assertIs(result, True)

    def test_overlap_is_rejected(self):
        # AC4: (630, 690) shares 630-660 with (600, 660)
        self.assertIs(can_book(630, 690, NOW, False, [(600, 660)]), False)

    def test_blocked_room_is_rejected(self):
        # AC3: the touching request is otherwise valid
        self.assertIs(can_book(660, 720, NOW, True, [(600, 660)]), False)

    def test_exactly_two_hours_is_allowed(self):
        # AC2: duration 120 is "at most 120"
        self.assertIs(can_book(720, 840, NOW, False, [(600, 660)]), True)

    def test_over_two_hours_is_rejected(self):
        # AC2: duration 121
        self.assertIs(can_book(720, 841, NOW, False, [(600, 660)]), False)

    def test_starts_now_is_rejected(self):
        # AC1: start > now is strict
        self.assertIs(can_book(540, 570, NOW, False, [(600, 660)]), False)

    # ---- zero-length and reversed times (AC1: start < end) --------------

    def test_zero_length_is_rejected(self):
        # only start < end fails: 700 > now, duration 0, no overlap
        self.assertIs(can_book(700, 700, NOW, False, list(BASE)), False)

    def test_reversed_is_rejected(self):
        # only start < end fails: duration -20 <= 120, 720 >= 660 so no overlap
        self.assertIs(can_book(720, 700, NOW, False, list(BASE)), False)

    # ---- the day bounds (AC1: end <= 1440, start > now) -----------------

    def test_ends_at_midnight_is_allowed(self):
        # end = 1440 is inside the bound, duration 120
        self.assertIs(can_book(1320, 1440, NOW, False, list(BASE)), True)

    def test_ends_after_midnight_is_rejected(self):
        # only end <= 1440 fails: duration 120, no overlap
        self.assertIs(can_book(1321, 1441, NOW, False, list(BASE)), False)

    def test_starts_one_minute_after_now_is_allowed(self):
        # start = now + 1 satisfies start > now
        self.assertIs(can_book(541, 571, NOW, False, list(BASE)), True)

    # ---- the other overlap relationships (AC4) --------------------------

    def test_touching_start_is_allowed(self):
        # new end == existing start; [560, 600) and [600, 660) share no minute
        self.assertIs(can_book(560, 600, NOW, False, list(BASE)), True)

    def test_inside_existing_is_rejected(self):
        self.assertIs(can_book(615, 645, NOW, False, list(BASE)), False)

    def test_contains_existing_is_rejected(self):
        # duration exactly 120, so only AC4 can reject it
        self.assertIs(can_book(570, 690, NOW, False, list(BASE)), False)

    def test_same_interval_is_rejected(self):
        self.assertIs(can_book(600, 660, NOW, False, list(BASE)), False)

    def test_one_minute_overlap_at_end_is_rejected(self):
        # new [550, 601) shares minute 600 with [600, 660)
        self.assertIs(can_book(550, 601, NOW, False, list(BASE)), False)

    def test_one_minute_overlap_at_start_is_rejected(self):
        # new [659, 700) shares minute 659 with [600, 660)
        self.assertIs(can_book(659, 700, NOW, False, list(BASE)), False)

    # ---- empty and several existing bookings (AC4, AC5) -----------------

    def test_empty_existing_is_allowed(self):
        # the overlap request from the table is fine when nothing is booked
        self.assertIs(can_book(630, 690, NOW, False, []), True)

    def test_fits_gap_between_several(self):
        # touches both neighbours
        self.assertIs(can_book(660, 720, NOW, False, [(600, 660), (720, 780)]), True)

    def test_clash_with_last_of_several_is_rejected(self):
        # unsorted; only the last booking clashes
        existing = [(900, 960), (600, 660), (730, 790)]
        self.assertIs(can_book(700, 760, NOW, False, existing), False)

    def test_clash_with_first_of_several_is_rejected(self):
        existing = [(730, 790), (900, 960), (600, 660)]
        self.assertIs(can_book(700, 760, NOW, False, existing), False)

    # ---- unchanged input (AC5, "Keep all inputs unchanged") -------------

    def test_existing_is_not_changed_when_allowed(self):
        existing = [(600, 660), (900, 960)]
        snapshot = list(existing)
        self.assertIs(can_book(660, 720, NOW, False, existing), True)
        self.assertEqual(existing, snapshot)

    def test_existing_is_not_changed_when_rejected(self):
        existing = [(900, 960), (600, 660)]
        snapshot = list(existing)
        self.assertIs(can_book(630, 690, NOW, False, existing), False)
        self.assertEqual(existing, snapshot)

    # ---- new edge case added in Part 4 (v1 passed everything) -----------

    def test_last_minute_of_day_is_allowed(self):
        # now = 1438 (valid), [1439, 1440) is one minute, ends at midnight
        self.assertIs(can_book(1439, 1440, 1438, False, list(BASE)), True)

    # ---- outside the contract (lab-report 9.2) --------------------------
    # The contract guarantees integer times. My decision is not-handled:
    # can_book adds no type check, so a string time raises TypeError from the
    # comparison. This test documents that decision; it is not an AC test.

    # ---- the SIS 03 cases T7-T11 (brief table, base now=540, [(600, 660)]) ----

    def test_t7_reversed_after_booking_is_rejected(self):
        # T7, AC1: 720-660 has end < start; it touches (600, 660) only at 660
        self.assertIs(can_book(720, 660, NOW, False, [(600, 660)]), False)

    def test_t8_ends_at_midnight_is_allowed(self):
        # T8, AC1: end = 1440 is allowed; 60 minutes, no overlap
        self.assertIs(can_book(1380, 1440, NOW, False, [(600, 660)]), True)

    def test_t9_past_midnight_is_rejected(self):
        # T9, AC1: end = 1441 is past the day
        self.assertIs(can_book(1380, 1441, NOW, False, [(600, 660)]), False)

    def test_t10_second_booking_is_checked(self):
        # T10, AC4: 720-780 touches nothing in (600, 660) but overlaps (700, 760)
        self.assertIs(can_book(720, 780, NOW, False, [(600, 660), (700, 760)]), False)

    def test_t11_same_check_twice_gives_same_answer(self):
        # T11, AC5: the first call must not change the data the second one reads
        existing = [(600, 660)]
        first = can_book(660, 720, NOW, False, existing)
        second = can_book(660, 720, NOW, False, existing)
        self.assertIs(first, True)
        self.assertIs(second, True)
        self.assertEqual(existing, [(600, 660)])

    def test_blocked_rejects_even_with_no_bookings(self):
        # AC3: blocked wins on its own, with an empty list
        self.assertIs(can_book(700, 760, NOW, True, []), False)
