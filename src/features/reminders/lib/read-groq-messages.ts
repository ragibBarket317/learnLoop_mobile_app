import type { ReminderMessage } from "../types";

const MAX_TITLE_LENGTH = 40;
const MAX_BODY_LENGTH = 120;

/** What Groq wrote for one day. A slot is null when its message was missing or broken. */
export type GroqDay = {
  date: string;
  goal: ReminderMessage | null;
  module: ReminderMessage | null;
  sleep: (ReminderMessage | null)[];
};

/**
 * Checks the JSON Groq returned against { days: [{ date, goal, module, sleep: [x3] }] }.
 * Returns the days in Groq's order; broken slots become null so a fallback can fill them.
 */
export function readGroqMessages(json: unknown): GroqDay[] {
  if (!isObject(json) || !Array.isArray(json.days)) return [];

  const days: GroqDay[] = [];
  for (const day of json.days) {
    if (!isObject(day)) continue;

    const sleepList = Array.isArray(day.sleep) ? day.sleep : [];
    days.push({
      date: typeof day.date === "string" ? day.date.trim() : "",
      goal: readMessage(day.goal),
      module: readMessage(day.module),
      sleep: [readMessage(sleepList[0]), readMessage(sleepList[1]), readMessage(sleepList[2])],
    });
  }

  return days;
}

/** Groq's day for a date. If Groq wrote the date differently, its day in the same position is used. */
export function findGroqDay(groqDays: GroqDay[], date: string, dayIndex: number): GroqDay | undefined {
  const sameDate = groqDays.find((day) => day.date === date);
  if (sameDate) return sameDate;

  const usesProperDates = groqDays.some((day) => /^\d{4}-\d{2}-\d{2}$/.test(day.date));
  return usesProperDates ? undefined : groqDays[dayIndex];
}

export function hasAnyMessage(day: GroqDay | undefined) {
  if (!day) return false;
  return Boolean(day.goal || day.module || day.sleep.some((message) => message !== null));
}

function readMessage(value: unknown): ReminderMessage | null {
  if (!isObject(value)) return null;

  const title = typeof value.title === "string" ? value.title.trim() : "";
  const body = typeof value.body === "string" ? value.body.trim() : "";
  if (!title || !body) return null;

  // A slightly long text is still fine on a phone, so it is cut instead of thrown away.
  return { title: cutText(title, MAX_TITLE_LENGTH), body: cutText(body, MAX_BODY_LENGTH) };
}

function cutText(text: string, maxLength: number) {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1)}…`;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
