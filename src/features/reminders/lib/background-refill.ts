import * as BackgroundTask from "expo-background-task";
import * as TaskManager from "expo-task-manager";
import { Platform } from "react-native";
import notifee from "react-native-notify-kit";

import { BACKGROUND_REFILL_MINUTES } from "@/config/notifications";
import { refreshReminders } from "./refresh-reminders";

const REFILL_TASK_NAME = "learnloop-reminder-refill";

// Tasks must be defined when the JavaScript bundle loads, not inside a component,
// because Android can start the app in the background just to run them.
if (Platform.OS === "android") {
  TaskManager.defineTask(REFILL_TASK_NAME, async () => {
    try {
      await refreshReminders();
      return BackgroundTask.BackgroundTaskResult.Success;
    } catch {
      return BackgroundTask.BackgroundTaskResult.Failed;
    }
  });

  // Tapping a reminder only opens the app, so background events need no work.
  // Registering a handler keeps the library from warning about a missing one.
  notifee.onBackgroundEvent(async () => {});
}

/** Asks Android to refill the reminders about once a day, even if the app isn't opened. */
export async function registerBackgroundRefill() {
  if (Platform.OS !== "android") return;

  const status = await BackgroundTask.getStatusAsync();
  if (status !== BackgroundTask.BackgroundTaskStatus.Available) return;

  const isRegistered = await TaskManager.isTaskRegisteredAsync(REFILL_TASK_NAME);
  if (!isRegistered) {
    await BackgroundTask.registerTaskAsync(REFILL_TASK_NAME, { minimumInterval: BACKGROUND_REFILL_MINUTES });
  }
}
