import { test, expect } from 'vitest';
import { canBook } from './booking';

// Fixed clock and fresh fixtures: 08:00, bookings 10:00-11:00 and 13:00-14:00.
const NOW = 480;
const fresh = () => [
  { start: 600, end: 660 },
  { start: 780, end: 840 },
];
const req = (start: number, end: number, blocked = false) => ({ start, end, now: NOW, blocked, bookings: fresh() });

test('T01 B3 AC4: a request that starts when booking 1 ends (11:00-12:00) is Available', () => {
  expect(canBook(req(660, 720))).toBe(true);
});

test('T02 AC4: a request that ends when booking 2 starts (12:00-13:00) is Available', () => {
  expect(canBook(req(720, 780))).toBe(true);
});

test('T03 AC1: start equal to end is Unavailable', () => {
  expect(canBook(req(900, 900))).toBe(false);
});

test('T04 AC1: a reversed interval is Unavailable', () => {
  expect(canBook(req(960, 900))).toBe(false);
});

test('T05 AC1: a request in the past (07:00-07:30) is Unavailable', () => {
  expect(canBook(req(420, 450))).toBe(false);
});

test('T06 AC1: a request that starts exactly now is Unavailable', () => {
  expect(canBook(req(480, 540))).toBe(false);
});

test('T07 B1 AC2: exactly 120 minutes (15:00-17:00) is Available', () => {
  expect(canBook(req(900, 1020))).toBe(true);
});

test('T08 B2 AC2: 121 minutes is Unavailable', () => {
  expect(canBook(req(900, 1021))).toBe(false);
});

test('T09 AC4: a request inside booking 1 (10:10-10:50) is Unavailable', () => {
  expect(canBook(req(610, 650))).toBe(false);
});

test('T10 AC4: a request covering booking 1 (09:50-11:10) is Unavailable', () => {
  expect(canBook(req(590, 670))).toBe(false);
});

test('T11 B4 AC4: a request overlapping the start of booking 1 (09:30-10:10) is Unavailable', () => {
  expect(canBook(req(570, 610))).toBe(false);
});

test('T12 AC4: a request identical to booking 1 is Unavailable', () => {
  expect(canBook(req(600, 660))).toBe(false);
});

test('T13 AC3: a blocked room is Unavailable even for a free slot', () => {
  expect(canBook(req(900, 960, true))).toBe(false);
});

test('T14 AC4: a free slot away from every booking (15:00-16:00) is Available', () => {
  expect(canBook(req(900, 960))).toBe(true);
});

test('X1 AC1: a request that ends after midnight (23:20-24:01) is Unavailable', () => {
  expect(canBook(req(1400, 1441))).toBe(false);
});

test('X2 AC1: a request that ends exactly at midnight (23:00-24:00) is Available', () => {
  expect(canBook(req(1380, 1440))).toBe(true);
});

test('AC5: an Available check (11:00-12:00) leaves the bookings unchanged', () => {
  const bookings = fresh();
  const before = structuredClone(bookings);
  expect(canBook({ start: 660, end: 720, now: NOW, blocked: false, bookings })).toBe(true);
  expect(bookings).toEqual(before);
});

test('BUG-A AC4: a request touching booking 1 and booking 2 on both sides (11:00-13:00) is Available', () => {
  expect(canBook(req(660, 780))).toBe(true);
});

test('BUG-B AC5: an Available request that touches nothing (18:00-19:00) leaves the bookings unchanged', () => {
  const bookings = fresh();
  const before = structuredClone(bookings);
  expect(canBook({ start: 1080, end: 1140, now: NOW, blocked: false, bookings })).toBe(true);
  expect(bookings).toEqual(before);
});
