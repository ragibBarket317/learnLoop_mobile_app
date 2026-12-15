import { Platform } from "react-native";

import { REFILL_WHEN_DAYS_LEFT } from "@/config/notifications";
import { todayKey } from "@/lib/dates";
import type { MessageBatch, ReminderContext } from "../types";
import { getContextKey } from "./describe-goal";
import { generateMessageBatch } from "./generate-message-batch";
import { loadReminderContext } from "./load-reminder-context";
import { loadMessageBatch, saveMessageBatch } from "./message-batch-storage";
import { loadReminderSettings } from "./reminder-settings-storage";
import { cancelAllReminders, scheduleBatch } from "./schedule-reminders";

type RefreshOptions = {
  /** Write new texts even when the saved ones are still fine (debug screen, new Groq model). */
  regenerate?: boolean;
};

let runningRefresh: Promise<void> | null = null;

/**
 * Makes sure the next days' reminders are scheduled: writes a new batch with Groq when it is
 * running out or the goal changed, then schedules it. Runs when the app opens, when settings
 * change and from the background task.
 */
export async function refreshReminders(options: RefreshOptions = {}) {
  // Reminders use Android's alarm and full-screen APIs, so they only run in the Android app.
  if (Platform.OS !== "android") return;

  // Opening the app and a settings change can ask at the same moment; one run is enough unless new texts are wanted.
  if (runningRefresh && !options.regenerate) return runningRefresh;
  if (runningRefresh) await runningRefresh;

  runningRefresh = runRefresh(options);
  try {
    await runningRefresh;
  } finally {
    runningRefresh = null;
  }
}

async function runRefresh(options: RefreshOptions) {
  const settings = await loadReminderSettings();
  if (!settings.enabled) {
    await cancelAllReminders();
    return;
  }

  const context = await loadReminderContext();
  let batch = await loadMessageBatch();

  if (options.regenerate || needsNewBatch(batch, context)) {
    batch = await generateMessageBatch(settings.groqModel, context);
    await saveMessageBatch(batch);
  }

  if (batch) await scheduleBatch(batch, settings);
}

function needsNewBatch(batch: MessageBatch | null, context: ReminderContext | null) {
  if (!batch) return true;
  if (batch.contextKey !== getContextKey(context)) return true;

  const today = todayKey();
  const daysLeft = batch.days.filter((day) => day.date >= today).length;
  return daysLeft < REFILL_WHEN_DAYS_LEFT;
}
