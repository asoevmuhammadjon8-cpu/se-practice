# AGENTS.md — Smart Campus Room Availability Checker

Instructions for any coding agent working in this project. Read this file before you change
anything, and follow it over any general habit of yours.

## Project

A React + TypeScript page (Vite) that tells a student whether a campus room is free for a
requested time. The booking rule lives in `src/booking.ts` (`canBook`); the page is `src/App.tsx`;
the tests are in `src/booking.test.ts`.

Scope: exactly one fictional room (Room A-101) with fictional in-memory bookings; never use real room names, timetables or data from any portal.

## Acceptance contract

- AC1 Reject start ≥ end and requests in the past.
- AC2 Enforce the maximum allowed duration (120 minutes).
- AC3 Reject a blocked room.
- AC4 Reject overlaps. A request that only touches a booking at an endpoint is allowed.
- AC5 Return Available / Unavailable without changing booking data.
- AC6 Give clear Available / Unavailable feedback on desktop and mobile.

## Commands

- Install: `npm install`
- Dev server: `npm run dev`
- Tests: `npm test`
- Build: `npm run build`

## You may

- Edit any file in the project.
- Add packages only with the user's approval.
- Do not add a login, a database or any backend service (no Supabase).
- Do not add or commit secrets: API keys, tokens, passwords or `.env` values.

## Before you finish

- Make sure the page still loads.
- Run `npm test` and `npm run build`; both must pass before you propose acceptance. Never deploy or publish anywhere (no Netlify, no production).
