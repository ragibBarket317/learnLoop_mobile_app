import { BATCH_DAYS } from "@/config/notifications";
import { addDays, todayKey } from "@/lib/dates";
import type { DayMessages, MessageBatch, ReminderContext } from "../types";
import { callGroq } from "./call-groq";
import { describeGoal, getContextKey } from "./describe-goal";
import { getFallbackGoalMessage, getFallbackModuleMessage, getFallbackSleepMessage } from "./fallback-messages";
import { findGroqDay, hasAnyMessage, readGroqMessages, type GroqDay } from "./read-groq-messages";

const SLEEP_MESSAGES_PER_DAY = 3;

/** Writes messages for the next 7 days with one Groq call. Any slot Groq didn't fill gets a fallback message. */
export async function generateMessageBatch(model: string, context: ReminderContext | null): Promise<MessageBatch> {
  const today = todayKey();
  const dates: string[] = [];
  for (let offset = 0; offset < BATCH_DAYS; offset++) {
    dates.push(addDays(today, offset));
  }

  let groqDays: GroqDay[] = [];
  let error: string | undefined;

  try {
    groqDays = readGroqMessages(await callGroq(model, context, dates));
  } catch (groqError) {
    error = groqError instanceof Error ? groqError.message : "Groq call failed";
  }

  const days = dates.map((date, dayIndex) => buildDay(date, dayIndex, findGroqDay(groqDays, date, dayIndex), context));
  const usedGroq = dates.some((date, dayIndex) => hasAnyMessage(findGroqDay(groqDays, date, dayIndex)));
  if (!usedGroq && !error) error = "Groq's JSON did not match the expected shape";

  return {
    generatedOn: today,
    contextKey: getContextKey(context),
    source: usedGroq ? "groq" : "fallback",
    error,
    days,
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
