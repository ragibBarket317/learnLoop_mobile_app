import AsyncStorage from "@react-native-async-storage/async-storage";

import type { MessageBatch, ReminderContext } from "../types";

const BATCH_KEY = "reminders.batch";
const CONTEXT_KEY = "reminders.context";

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

export async function clearReminderCache() {
  await AsyncStorage.multiRemove([BATCH_KEY, CONTEXT_KEY]);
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
