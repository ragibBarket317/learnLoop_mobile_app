import notifee from "react-native-notify-kit";

import type { MessageBatch, ReminderSettings, ScheduledReminder } from "../types";
import { buildNotification, buildTrigger } from "./build-notification";
import { listDaySlots } from "./list-day-slots";
import { ensureReminderChannels } from "./notification-channels";
import { isReminderId, isTestReminderId, TEST_ID_PREFIX } from "./time-slots";

const TEST_DELAY_MS = 10 * 1000;

/** Replaces every scheduled reminder with the ones from the batch that are still in the future. */
export async function scheduleBatch(batch: MessageBatch, settings: ReminderSettings) {
  await ensureReminderChannels();
  await cancelDailyReminders();

  const now = Date.now();

  for (const day of batch.days) {
    for (const slot of listDaySlots(day, settings)) {
      if (!slot.enabled || slot.timestamp <= now) continue;

      const notification = buildNotification(slot.id, slot.message, slot.fullScreen);
      await notifee.createTriggerNotification(notification, buildTrigger(slot.timestamp));
    }
  }
}

/** Cancels the goal, module and sleep reminders. A test alarm from the debug screen is left alone. */
export async function cancelDailyReminders() {
  const ids = await notifee.getTriggerNotificationIds();
  const reminderIds = ids.filter((id) => isReminderId(id) && !isTestReminderId(id));
  if (reminderIds.length > 0) await notifee.cancelTriggerNotifications(reminderIds);
}

/** Cancels every reminder of this app, test alarms included (on log out). */
export async function cancelAllReminders() {
  const ids = await notifee.getTriggerNotificationIds();
  const reminderIds = ids.filter(isReminderId);
  if (reminderIds.length > 0) await notifee.cancelTriggerNotifications(reminderIds);
}

/** For the debug screen: every scheduled reminder, soonest first. */
export async function listScheduledReminders(): Promise<ScheduledReminder[]> {
  const triggers = await notifee.getTriggerNotifications();
  const reminders: ScheduledReminder[] = [];

  for (const { notification, trigger } of triggers) {
    const id = notification.id ?? "";
    if (!isReminderId(id) || !("timestamp" in trigger)) continue;

    reminders.push({ id, timestamp: trigger.timestamp, title: notification.title ?? "", body: notification.body ?? "" });
  }

  return reminders.sort((first, second) => first.timestamp - second.timestamp);
}

export async function scheduleTestFullScreenReminder() {
  await ensureReminderChannels();

  const message = { title: "টেস্ট অ্যালার্ম ⏰", body: "ফুল-স্ক্রিন রিমাইন্ডার কাজ করছে! এবার আসল লক্ষ্যের দিকে চলো।" };
  const notification = buildNotification(`${TEST_ID_PREFIX}${Date.now()}`, message, true);
  await notifee.createTriggerNotification(notification, buildTrigger(Date.now() + TEST_DELAY_MS));
}
