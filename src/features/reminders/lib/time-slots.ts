import { parseDateKey } from "@/lib/dates";
import type { ReminderKind } from "../types";

export const TEST_ID_PREFIX = "test-";
const REMINDER_ID_PREFIXES = ["goal-", "module-", "sleep-", TEST_ID_PREFIX];

/** The moment a reminder fires: the day's date plus an "HH:mm" time, in the phone's local time. */
export function getSlotTimestamp(dateKey: string, time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  const moment = parseDateKey(dateKey);
  moment.setHours(hours, minutes, 0, 0);
  return moment.getTime();
}

/**
 * "sleep-2026-12-15-2200": the same slot always gets the same ID,
 * so scheduling again replaces the old notification instead of adding a second one.
 */
export function buildReminderId(kind: ReminderKind, dateKey: string, time: string) {
  return `${kind}-${dateKey}-${time.replace(":", "")}`;
}

/** Tells our scheduled reminders apart from any other notification. */
export function isReminderId(id: string) {
  return REMINDER_ID_PREFIXES.some((prefix) => id.startsWith(prefix));
}

export function isTestReminderId(id: string) {
  return id.startsWith(TEST_ID_PREFIX);
}

export function timeToDate(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date;
}

export function dateToTime(date: Date) {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

/** "10:30 PM": times on buttons stay English. */
export function formatTimeInEnglish(time: string) {
  return timeToDate(time).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}
