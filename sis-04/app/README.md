# Smart Campus — Room Availability Checker

Checks whether one fictional room (Room A-101) is free for a requested time today.
No login, no database: the bookings are fictional fixtures held in memory. Times are
minutes after midnight inside `canBook`; the page converts `HH:MM`.

```text
npm install
npm run dev      # the page
npx vitest run   # the suite (src/booking.test.ts)
```

- `src/booking.ts` — `canBook({ start, end, now, blocked, bookings })`: AC1–AC5.
- `src/data.ts` — the fictional room and its bookings.
- `src/App.tsx` — the form and the Available / Unavailable message (AC6).
- `src/booking.test.ts` — T01–T14, X1, X2, AC5.
