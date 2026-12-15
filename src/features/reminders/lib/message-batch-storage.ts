import AsyncStorage from "@react-native-async-storage/async-storage";

import type { MessageBatch, ReminderContext } from "../types";

const BATCH_KEY = "reminders.batch";
const CONTEXT_KEY = "reminders.context";
const LAST_REFRESH_KEY = "reminders.lastRefresh";

export async function loadMessageBatch(): Promise<MessageBatch | null> {
  return readJson<MessageBatch>(BATCH_KEY);
}

export async function saveMessageBatch(batch: MessageBatch) {
  await AsyncStorage.setItem(BATCH_KEY, JSON.stringify(batch));
}

// The last context is kept so the reminders can still be refilled offline or from the background task.
export async function loadCachedContext(): Promise<ReminderContext | null> {
  return readJson<ReminderContext>(CONTEXT_KEY);
}

export async function saveCachedContext(context: ReminderContext) {
  await AsyncStorage.setItem(CONTEXT_KEY, JSON.stringify(context));
}

/** When reminders were last scheduled and why it failed, if it did. Shown on the debug screen. */
export type LastRefresh = {
  at: string;
  error?: string;
};

// Refreshes from app open and the background task have no screen to show errors on, so the last one is kept.
export async function saveLastRefresh(lastRefresh: LastRefresh) {
  await AsyncStorage.setItem(LAST_REFRESH_KEY, JSON.stringify(lastRefresh));
}

export async function loadLastRefresh(): Promise<LastRefresh | null> {
  return readJson<LastRefresh>(LAST_REFRESH_KEY);
}

export async function clearReminderCache() {
  await AsyncStorage.multiRemove([BATCH_KEY, CONTEXT_KEY, LAST_REFRESH_KEY]);
}

async function readJson<T>(key: string): Promise<T | null> {
  const saved = await AsyncStorage.getItem(key);
  if (!saved) return null;

  try {
    return JSON.parse(saved) as T;
  } catch {
    return null;
  }
}
