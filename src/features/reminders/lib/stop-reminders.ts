import { Platform } from "react-native";

import { clearReminderCache } from "./message-batch-storage";
import { refreshReminders } from "./refresh-reminders";
import { cancelAllReminders } from "./schedule-reminders";

/** On log out (after the tokens are deleted): cancels every reminder and forgets the saved texts and goal. */
export async function stopReminders() {
  if (Platform.OS !== "android") return;

  // Goes through the refresh queue, so a refresh that was already running can't schedule again afterwards.
  // With no tokens left, this run only cancels.
  await refreshReminders().catch(() => {});
  await cancelAllReminders();
  await clearReminderCache();
}
