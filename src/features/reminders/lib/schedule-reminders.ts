import notifee from "react-native-notify-kit";

import type { DayMessages, MessageBatch, ReminderKind, ReminderMessage, ReminderSettings, ScheduledReminder } from "../types";
import { buildNotification, buildTrigger } from "./build-notification";
import { ensureReminderChannels } from "./notification-channels";
import { buildReminderId, getSlotTimestamp, isReminderId } from "./time-slots";

const TEST_DELAY_MS = 10 * 1000;

/** Replaces every scheduled reminder with the ones from the batch that are still in the future. */
export async function scheduleBatch(batch: MessageBatch, settings: ReminderSettings) {
  await ensureReminderChannels();
  await cancelAllReminders();

  const now = Date.now();
  const kinds: ReminderKind[] = ["goal", "module", "sleep"];

  for (const day of batch.days) {
    for (const kind of kinds) {
      const kindSettings = settings.kinds[kind];
      if (!kindSettings.enabled) continue;

      for (let slot = 0; slot < kindSettings.times.length; slot++) {
        const time = kindSettings.times[slot];
        const timestamp = getSlotTimestamp(day.date, time);
        if (timestamp <= now) continue;

        const id = buildReminderId(kind, day.date, time);
        const message = pickMessage(day, kind, slot);
        await notifee.createTriggerNotification(buildNotification(id, message, kindSettings.fullScreen), buildTrigger(timestamp));
      }
    }
  }
}

function pickMessage(day: DayMessages, kind: ReminderKind, slot: number): ReminderMessage {
  if (kind === "goal") return day.goal;
  if (kind === "module") return day.module;
  return day.sleep[Math.min(slot, day.sleep.length - 1)];
}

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
  const notification = buildNotification(`test-${Date.now()}`, message, true);
  await notifee.createTriggerNotification(notification, buildTrigger(Date.now() + TEST_DELAY_MS));
}
