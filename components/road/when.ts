// components/road/when.ts: dates as people say them. Slots arrive as "2026-09-22" and "11:30:00".
import { format, isValid, parseISO } from "date-fns";

export function niceDate(iso: string, pattern = "d MMMM yyyy") {
  const d = parseISO(iso);
  return isValid(d) ? format(d, pattern) : iso;
}

export function niceSlot(slot: { date: string; start_time: string; end_time: string }) {
  return `${niceDate(slot.date, "EEE d MMM")}, ${slot.start_time.slice(0, 5)}\u00a0to\u00a0${slot.end_time.slice(0, 5)}`;
}
