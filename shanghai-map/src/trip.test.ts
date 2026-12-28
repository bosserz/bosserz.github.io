import { describe, expect, it } from 'vitest';
import { dateLabel, todayTripDay } from './trip';

describe('trip calendar', () => {
  it('labels Day 1..6 as 30 Dec 2026..4 Jan 2027', () => {
    expect([1, 2, 3, 4, 5, 6].map(dateLabel)).toEqual(['Wed 30 Dec', 'Thu 31 Dec', 'Fri 1 Jan', 'Sat 2 Jan', 'Sun 3 Jan', 'Mon 4 Jan']);
  });
  it("knows which trip day today is (local time), and null outside the trip", () => {
    expect(todayTripDay(new Date(2026, 11, 30, 8, 0))).toBe(1);
    expect(todayTripDay(new Date(2027, 0, 4, 23, 59))).toBe(6);
    expect(todayTripDay(new Date(2026, 11, 29, 23, 59))).toBeNull();
    expect(todayTripDay(new Date(2027, 0, 5, 0, 1))).toBeNull();
  });
});
