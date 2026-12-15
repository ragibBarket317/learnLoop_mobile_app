import type { ReminderMessage } from "../types";

const MAX_TITLE_LENGTH = 40;
const MAX_BODY_LENGTH = 120;

/** What Groq wrote for one day. A slot is null when its message was missing or broken. */
export type GroqDay = {
  goal: ReminderMessage | null;
  module: ReminderMessage | null;
  sleep: (ReminderMessage | null)[];
};

/**
 * Checks the JSON Groq returned against { days: [{ date, goal, module, sleep: [x3] }] }.
 * Returns the days by date; broken slots become null so a fallback can fill them.
 */
export function readGroqMessages(json: unknown): Map<string, GroqDay> {
  const daysByDate = new Map<string, GroqDay>();
  if (!isObject(json) || !Array.isArray(json.days)) return daysByDate;

  for (const day of json.days) {
    if (!isObject(day) || typeof day.date !== "string") continue;

    const sleepList = Array.isArray(day.sleep) ? day.sleep : [];
    daysByDate.set(day.date, {
      goal: readMessage(day.goal),
      module: readMessage(day.module),
      sleep: [readMessage(sleepList[0]), readMessage(sleepList[1]), readMessage(sleepList[2])],
    });
  }

  return daysByDate;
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
