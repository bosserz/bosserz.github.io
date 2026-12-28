/**
 * Trip calendar. Day N in places.csv = TRIP_START + (N - 1) days.
 * Change TRIP_START to move the whole trip; edit DAYS to rename a day.
 */
export const TRIP_START = '2026-12-30';

export interface TripDay {
  day: number;
  title: string;
  base: string;
  /** Route line + day chip accent. */
  color: string;
  /** Shown in the timeline when the day has no pins (e.g. a trip outside Shanghai). */
  note?: string;
}

export const DAYS: TripDay[] = [
  { day: 1, title: 'Arrival, Nanjing Rd & The Bund', base: "PVG 07:00 → Waiting Hotel (唯庭酒店), Nanjing East Rd metro (Lines 2, 10)", color: '#c2255c' },
  { day: 2, title: "Old City, Pudong & New Year's Eve", base: "Yuyuan Garden metro (Lines 10, 14) → Lujiazui (2, 14) → People's Square (1, 2, 8), then walk to the hotel", color: '#6741d9' },
  { day: 3, title: 'Former French Concession', base: 'Line 10 from Nanjing East Rd → Shanghai Library / Jiaotong Univ. (Lines 10, 11) → Huaihai Middle Rd (13)', color: '#0c8599' },
  {
    day: 4, title: 'Hangzhou day trip', base: 'Nanjing East Rd → Hongqiao Railway Station (Line 2 direct) → Hangzhou East (杭州东站)', color: '#2f9e44',
    note: 'Outside this map. ~07:30 train → Broken Bridge & Bai Causeway → lunch → Lingyin / Feilai Peak (book ahead) → Leifeng Pagoda at sunset → Hefang Street → ~20:30 train back. Full plan in SHANGHAI_ITINERARY.md.',
  },
  { day: 5, title: "West Bund, Jing'an & Xintiandi", base: "Taxi → Jing'an Temple (Lines 2, 7, 14) → Xintiandi (10, 13)", color: '#e67700' },
  { day: 6, title: 'Pastries, dim sum & flight home', base: "West Nanjing Rd (Lines 2, 12, 13) → People's Square → hotel → PVG for 21:10", color: '#1971c2' },
];

function dateOf(day: number): Date {
  const [y, m, d] = TRIP_START.split('-').map(Number);
  return new Date(y, m - 1, d + day - 1);
}

/** "Fri 1 Jan" */
export function dateLabel(day: number): string {
  return dateOf(day).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
}

/** The trip day that is today on this device, or null outside the trip. */
export function todayTripDay(now = new Date()): number | null {
  const start = dateOf(1);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const n = Math.round((today.getTime() - start.getTime()) / 86400000) + 1;
  return DAYS.some((d) => d.day === n) ? n : null;
}

export const dayInfo = (day: number | null) => DAYS.find((d) => d.day === day);
