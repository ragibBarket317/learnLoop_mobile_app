import type { NotificationPreferences } from "@/features/user/types";
import { useSaveProfile } from "../hooks/use-save-profile";
import { PreferenceSwitch } from "./preference-switch";

type NotificationPreferencesFormProps = {
  preferences: NotificationPreferences;
};

/** Each switch saves on its own, so there is no Save button. */
export function NotificationPreferencesForm({ preferences }: NotificationPreferencesFormProps) {
  const { saveProfile, isSaving } = useSaveProfile();

  function savePreference(key: keyof NotificationPreferences, value: boolean) {
    saveProfile({ notifications: { [key]: value } }, "রিমাইন্ডার সেটিং সেভ হয়েছে 🔔");
  }

  return (
    <>
      <PreferenceSwitch
        label="Daily reminder"
        value={preferences.dailyReminder}
        disabled={isSaving}
        onChange={(value) => savePreference("dailyReminder", value)}
      />
      <PreferenceSwitch
        label="Deadline alerts"
        value={preferences.deadlineAlerts}
        disabled={isSaving}
        onChange={(value) => savePreference("deadlineAlerts", value)}
      />
      <PreferenceSwitch
        label="Weekly report"
        value={preferences.weeklyReport}
        disabled={isSaving}
        onChange={(value) => savePreference("weeklyReport", value)}
      />
      <PreferenceSwitch
        label="Send emails"
        value={preferences.emailEnabled}
        disabled={isSaving}
        onChange={(value) => savePreference("emailEnabled", value)}
      />
    </>
  );
}
