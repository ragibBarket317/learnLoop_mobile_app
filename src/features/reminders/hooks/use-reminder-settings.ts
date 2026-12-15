import { useEffect, useState } from "react";

import { useToast } from "@/hooks/use-toast";
import { refreshReminders } from "../lib/refresh-reminders";
import { loadReminderSettings, saveReminderSettings } from "../lib/reminder-settings-storage";
import type { ReminderSettings } from "../types";

/** The phone reminder settings (saved on the phone). Every change is saved and rescheduled right away. */
export function useReminderSettings() {
  const toast = useToast();
  const [settings, setSettings] = useState<ReminderSettings | null>(null);

  useEffect(() => {
    loadReminderSettings().then(setSettings);
  }, []);

  async function updateSettings(nextSettings: ReminderSettings, successMessage: string) {
    setSettings(nextSettings);

    try {
      // The Groq form on the same screen saves the model on its own; keep its latest value.
      const savedSettings = await loadReminderSettings();
      await saveReminderSettings({ ...nextSettings, groqModel: savedSettings.groqModel });
      await refreshReminders();
      toast.success(successMessage);
    } catch {
      toast.error(new Error("রিমাইন্ডার সেট করতে পারলাম না 😕 অ্যাপটা বন্ধ করে আবার খুলে দেখো।"));
    }
  }

  return { settings, updateSettings };
}
