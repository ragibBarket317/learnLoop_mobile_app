import { BATCH_DAYS } from "@/config/notifications";
import { addDays, todayKey } from "@/lib/dates";
import type { DayMessages, MessageBatch, ReminderContext } from "../types";
import { callGroq } from "./call-groq";
import { describeGoal, getContextKey } from "./describe-goal";
import { getFallbackGoalMessage, getFallbackModuleMessage, getFallbackSleepMessage } from "./fallback-messages";
import { readGroqMessages, type GroqDay } from "./read-groq-messages";

const SLEEP_MESSAGES_PER_DAY = 3;

/** Writes messages for the next 7 days with one Groq call. Any slot Groq didn't fill gets a fallback message. */
export async function generateMessageBatch(model: string, context: ReminderContext | null): Promise<MessageBatch> {
  const today = todayKey();
  const dates: string[] = [];
  for (let offset = 0; offset < BATCH_DAYS; offset++) {
    dates.push(addDays(today, offset));
  }

  let groqDays = new Map<string, GroqDay>();
  let error: string | undefined;

  try {
    groqDays = readGroqMessages(await callGroq(model, context, dates));
    if (groqDays.size === 0) error = "Groq's JSON did not match the expected shape";
  } catch (groqError) {
    error = groqError instanceof Error ? groqError.message : "Groq call failed";
  }

  return {
    generatedOn: today,
    contextKey: getContextKey(context),
    source: groqDays.size > 0 ? "groq" : "fallback",
    error,
    days: dates.map((date, dayIndex) => buildDay(date, dayIndex, groqDays.get(date), context)),
  };
}

function buildDay(date: string, dayIndex: number, groqDay: GroqDay | undefined, context: ReminderContext | null): DayMessages {
  const currentModule = context ? context.currentModule : null;

  const sleep = [];
  for (let level = 0; level < SLEEP_MESSAGES_PER_DAY; level++) {
    sleep.push(groqDay?.sleep[level] ?? getFallbackSleepMessage(level, dayIndex));
  }

  return {
    date,
    goal: groqDay?.goal ?? getFallbackGoalMessage(describeGoal(context), dayIndex),
    module: groqDay?.module ?? getFallbackModuleMessage(currentModule, dayIndex),
    sleep,
  };
}
