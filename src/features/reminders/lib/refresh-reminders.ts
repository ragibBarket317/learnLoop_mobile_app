import { Platform } from "react-native";

import { REFILL_WHEN_DAYS_LEFT } from "@/config/notifications";
import { todayKey } from "@/lib/dates";
import { getRefreshToken } from "@/lib/token-storage";
import type { MessageBatch, ReminderContext } from "../types";
import { getContextKey } from "./describe-goal";
import { generateMessageBatch } from "./generate-message-batch";
import { loadReminderContext } from "./load-reminder-context";
import { loadMessageBatch, saveLastRefresh, saveMessageBatch } from "./message-batch-storage";
import { loadReminderSettings } from "./reminder-settings-storage";
import { cancelDailyReminders, scheduleBatch } from "./schedule-reminders";

type RefreshOptions = {
  /** Write new texts even when the saved ones are still fine (debug screen, new Groq model). */
  regenerate?: boolean;
};

// Refreshes run one after another. A run that is already going may have read the settings
// before the latest change (a slow Groq call can take a minute), so a new request waits for it
// and then runs with fresh settings. Its failures are caught here so one error doesn't block the next run.
let refreshQueue: Promise<void> = Promise.resolve();

/**
 * Makes sure the next days' reminders are scheduled: writes a new batch with Groq when it is
 * running out or the goal changed, then schedules it. Runs when the app opens, when settings
 * change and from the background task.
 */
export function refreshReminders(options: RefreshOptions = {}): Promise<void> {
  // Reminders use Android's alarm and full-screen APIs, so they only run in the Android app.
  if (Platform.OS !== "android") return Promise.resolve();

  const thisRun = refreshQueue.then(() => runAndRecord(options));
  refreshQueue = thisRun.catch(() => {});
  return thisRun;
}

async function runAndRecord(options: RefreshOptions) {
  try {
    await runRefresh(options);
    await saveLastRefresh({ at: new Date().toISOString() });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    await saveLastRefresh({ at: new Date().toISOString(), error: message });
    throw error;
  }
}

async function runRefresh(options: RefreshOptions) {
  // The background task keeps running after log out; without this it would schedule reminders for nobody.
  const isLoggedIn = Boolean(await getRefreshToken());
  const settings = await loadReminderSettings();
  if (!isLoggedIn || !settings.enabled) {
    await cancelDailyReminders();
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
