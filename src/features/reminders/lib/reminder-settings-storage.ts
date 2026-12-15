import AsyncStorage from "@react-native-async-storage/async-storage";

import { DEFAULT_REMINDER_SETTINGS } from "@/config/notifications";
import type { ReminderKind, ReminderSettings } from "../types";

const SETTINGS_KEY = "reminders.settings";
const KINDS: ReminderKind[] = ["goal", "module", "sleep"];

export async function loadReminderSettings(): Promise<ReminderSettings> {
  const saved = await AsyncStorage.getItem(SETTINGS_KEY);
  if (!saved) return DEFAULT_REMINDER_SETTINGS;

  try {
    return mergeWithDefaults(JSON.parse(saved));
  } catch {
    return DEFAULT_REMINDER_SETTINGS;
  }
}

export async function saveReminderSettings(settings: ReminderSettings) {
  await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

// Saved settings from an older app version may miss a reminder kind or a time, so missing parts come from the defaults.
function mergeWithDefaults(saved: Partial<ReminderSettings>): ReminderSettings {
  const settings: ReminderSettings = {
    enabled: saved.enabled ?? DEFAULT_REMINDER_SETTINGS.enabled,
    groqModel: saved.groqModel || DEFAULT_REMINDER_SETTINGS.groqModel,
    kinds: { ...DEFAULT_REMINDER_SETTINGS.kinds },
  };

  for (const kind of KINDS) {
    const defaults = DEFAULT_REMINDER_SETTINGS.kinds[kind];
    const savedKind = saved.kinds?.[kind];
    const hasAllTimes = savedKind?.times?.length === defaults.times.length;

    settings.kinds[kind] = {
      enabled: savedKind?.enabled ?? defaults.enabled,
      fullScreen: savedKind?.fullScreen ?? defaults.fullScreen,
      times: hasAllTimes ? savedKind.times : defaults.times,
    };
  }

  return settings;
}
