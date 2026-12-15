import { Platform } from "react-native";

import { clearReminderCache } from "./message-batch-storage";
import { cancelAllReminders } from "./schedule-reminders";

/** On log out: cancels every scheduled reminder and forgets the saved texts and goal. */
export async function stopReminders() {
  if (Platform.OS !== "android") return;

  await cancelAllReminders();
  await clearReminderCache();
}
