# Smart Campus — Room Availability Checker (SIS #04)

Choose a fictional room by attendees and equipment, then check whether it is free today.
No login, no database, no network: the rooms and bookings are fictional data in `src/rooms.ts`,
and the current time is fixed at 08:00 (`NOW`). Times are minutes after midnight inside the rules.

```text
npm install
npm run dev      # the page (Vite)
npx vitest run   # the whole suite (41 tests)
npm run build    # type-check and production build
```

| File | Responsibility |
| --- | --- |
| `src/rooms.ts` | `Room` type, `ROOMS` (5 fictional rooms), `NOW`, `EQUIPMENT` — data only |
| `src/filter.ts` | `filterRooms(rooms, { attendees, equipment })` — F1 capacity ≥ attendees, F2 all selected equipment |
| `src/booking.ts` | `canBook` (AC1–AC5, unchanged from week-08), `checkRoom(rooms, roomId, { start, end, now })` (F3, F5), `message`, `formatRange`, time helpers |
| `src/App.tsx` | the page: holds only the user's choices, imports every rule |
| `src/components/` | `RoomFilters`, `RoomList` (with the F4 empty state), `ResultMessage` |
| `src/*.test.ts(x)` | Vitest: `booking.test.ts`, `filter.test.ts`, `room.test.ts`, `App.test.tsx` (jsdom + Testing Library) |
