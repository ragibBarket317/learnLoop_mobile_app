import {
  AndroidCategory,
  AndroidImportance,
  AndroidVisibility,
  TriggerType,
  type Notification,
  type TimestampTrigger,
} from "react-native-notify-kit";

import { REMINDER_CHANNELS } from "@/config/notifications";
import { colors } from "@/config/theme";
import type { ReminderMessage } from "../types";

/** A full-screen alarm (goal) or a normal heads-up notification (module, sleep). */
export function buildNotification(id: string, message: ReminderMessage, fullScreen: boolean): Notification {
  return {
    id,
    title: message.title,
    body: message.body,
    android: {
      channelId: fullScreen ? REMINDER_CHANNELS.alarm : REMINDER_CHANNELS.normal,
      // Generated from assets/notification-icon.png by the notify-kit config plugin (see app.json).
      smallIcon: "ic_notification",
      color: colors.primary,
      importance: AndroidImportance.HIGH,
      category: fullScreen ? AndroidCategory.ALARM : AndroidCategory.REMINDER,
      visibility: AndroidVisibility.PUBLIC,
      pressAction: { id: "default" },
      fullScreenAction: fullScreen ? { id: "default" } : undefined,
      lightUpScreen: fullScreen,
      autoCancel: true,
    },
  };
}

// One-off triggers (not daily repeats): every day has its own text.
// allowWhileIdle keeps them on time when the phone is in Doze mode.
export function buildTrigger(timestamp: number): TimestampTrigger {
  return {
    type: TriggerType.TIMESTAMP,
    timestamp,
    alarmManager: { allowWhileIdle: true },
  };
}
