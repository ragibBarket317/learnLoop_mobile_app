import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

import { todayKey } from "@/lib/dates";
import { listDaySlots, type ReminderSlot } from "../lib/list-day-slots";
import { loadMessageBatch } from "../lib/message-batch-storage";
import { loadReminderSettings } from "../lib/reminder-settings-storage";
import type { MessageBatch } from "../types";

export type PreviewSlot = ReminderSlot & {
  /** Its time has already passed today, so it was sent (or skipped if it was off). */
  isPast: boolean;
};

export type PreviewDay = {
  date: string;
  slots: PreviewSlot[];
};

export type ReminderPreview = {
  batch: MessageBatch | null;
  days: PreviewDay[];
};

/** The saved messages from today on, laid out by day and time. Reloads whenever the screen is opened. */
export function useReminderPreview() {
  const [preview, setPreview] = useState<ReminderPreview | null>(null);

  const reload = useCallback(async () => {
    setPreview(await loadPreview());
  }, []);

  // Times may have been changed in Settings since this screen was last open.
  useFocusEffect(
    useCallback(() => {
      loadPreview().then(setPreview);
    }, []),
  );

  return { preview, reload };
}

async function loadPreview(): Promise<ReminderPreview> {
  const [batch, settings] = await Promise.all([loadMessageBatch(), loadReminderSettings()]);
  if (!batch) return { batch: null, days: [] };

  const today = todayKey();
  const now = Date.now();
  const days = batch.days
    .filter((day) => day.date >= today)
    .map((day) => ({
      date: day.date,
      slots: listDaySlots(day, settings).map((slot) => ({ ...slot, isPast: slot.timestamp <= now })),
    }));

  return { batch, days };
}
