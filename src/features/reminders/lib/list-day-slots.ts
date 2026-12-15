import type { DayMessages, ReminderKind, ReminderMessage, ReminderSettings } from "../types";
import { buildReminderId, getSlotTimestamp } from "./time-slots";

/** One reminder of one day: when it fires and what it says. */
export type ReminderSlot = {
  id: string;
  kind: ReminderKind;
  /** "HH:mm" */
  time: string;
  timestamp: number;
  message: ReminderMessage;
  fullScreen: boolean;
  /** False when the user turned this reminder type off in Settings. */
  enabled: boolean;
};

const KINDS: ReminderKind[] = ["goal", "module", "sleep"];

/** Every reminder slot of a day, in time order. Used both for scheduling and for the preview screen. */
export function listDaySlots(day: DayMessages, settings: ReminderSettings): ReminderSlot[] {
  const slots: ReminderSlot[] = [];

  for (const kind of KINDS) {
    const kindSettings = settings.kinds[kind];

    kindSettings.times.forEach((time, slotIndex) => {
      slots.push({
        id: buildReminderId(kind, day.date, time),
        kind,
        time,
        timestamp: getSlotTimestamp(day.date, time),
        message: pickMessage(day, kind, slotIndex),
        fullScreen: kindSettings.fullScreen,
        enabled: settings.enabled && kindSettings.enabled,
      });
    });
  }

  return slots.sort((first, second) => first.timestamp - second.timestamp);
}

function pickMessage(day: DayMessages, kind: ReminderKind, slotIndex: number): ReminderMessage {
  if (kind === "goal") return day.goal;
  if (kind === "module") return day.module;
  return day.sleep[Math.min(slotIndex, day.sleep.length - 1)];
}
