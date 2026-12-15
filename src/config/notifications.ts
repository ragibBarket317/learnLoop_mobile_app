import type { ReminderSettings } from "@/features/reminders/types";

// Phone reminders scheduled on the device (not the server's in-app notifications).
// Times are "HH:mm" in the phone's local time (Asia/Dhaka on the user's phone).
// The user can change all of this in Settings → Notifications; these are only the first values.
export const DEFAULT_REMINDER_SETTINGS: ReminderSettings = {
  enabled: true,
  kinds: {
    goal: { enabled: true, times: ["08:30"], fullScreen: true },
    module: { enabled: true, times: ["18:00"], fullScreen: false },
    // Three sleep reminders: the messages get more insistent from the first to the last.
    sleep: { enabled: true, times: ["22:00", "22:30", "23:00"], fullScreen: false },
  },
  groqModel: "openai/gpt-oss-120b",
};

export const GROQ_CHAT_URL = "https://api.groq.com/openai/v1/chat/completions";

/** How many days of messages one Groq call writes. */
export const BATCH_DAYS = 7;

/** A new batch is written when fewer days than this are left. */
export const REFILL_WHEN_DAYS_LEFT = 3;

/** The background refill asks Android to run about once a day (in minutes). */
export const BACKGROUND_REFILL_MINUTES = 24 * 60;

export const REMINDER_CHANNELS = {
  alarm: "reminders-alarm",
  normal: "reminders",
};
