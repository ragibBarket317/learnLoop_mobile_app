import notifee, { AndroidImportance, AndroidVisibility } from "react-native-notify-kit";

import { REMINDER_CHANNELS } from "@/config/notifications";

/** Creating a channel that already exists does nothing, so this is safe to call before every scheduling. */
export async function ensureReminderChannels() {
  await notifee.createChannel({
    id: REMINDER_CHANNELS.alarm,
    name: "Alarm reminders",
    description: "Full-screen morning goal reminder",
    importance: AndroidImportance.HIGH,
    visibility: AndroidVisibility.PUBLIC,
    sound: "default",
    vibration: true,
  });

  await notifee.createChannel({
    id: REMINDER_CHANNELS.normal,
    name: "Reminders",
    description: "Module and sleep reminders",
    importance: AndroidImportance.HIGH,
    visibility: AndroidVisibility.PUBLIC,
    sound: "default",
    vibration: true,
  });
}
