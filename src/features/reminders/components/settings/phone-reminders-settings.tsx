import { router } from "expo-router";
import { Platform, StyleSheet, Text } from "react-native";

import { Button } from "@/components/ui/button";
import { colors, fontSize } from "@/config/theme";
import { PreferenceSwitch } from "@/features/settings/components/preference-switch";
import { useReminderSettings } from "../../hooks/use-reminder-settings";
import type { ReminderKind, ReminderKindSettings } from "../../types";
import { PermissionNotice } from "./permission-notice";
import { ReminderKindCard } from "./reminder-kind-card";

const kindTexts: { kind: ReminderKind; label: string; description: string }[] = [
  { kind: "goal", label: "Morning goal", description: "সকালে তোমার লক্ষ্য মনে করিয়ে দেবে, AI দিয়ে লেখা মজার মেসেজে।" },
  { kind: "module", label: "Module left", description: "যে মডিউলটা বাকি, সেটা শেষ করার খোঁচা।" },
  { kind: "sleep", label: "Sleep reminders", description: "রাতে ৩ বার ঘুমাতে বলবে, শেষবার সবচেয়ে কড়া করে।" },
];

/** Settings → Notifications: which phone reminders come, and when. */
export function PhoneRemindersSettings() {
  const { settings, updateSettings } = useReminderSettings();

  if (Platform.OS !== "android") {
    return <Text style={styles.help}>ফোনের রিমাইন্ডার শুধু Android অ্যাপে চলে। ফোনে অ্যাপটা খুলে সেট করো।</Text>;
  }

  if (!settings) return null;

  function changeKind(kind: ReminderKind, kindSettings: ReminderKindSettings, successMessage: string) {
    if (!settings) return;
    updateSettings({ ...settings, kinds: { ...settings.kinds, [kind]: kindSettings } }, successMessage);
  }

  return (
    <>
      <PermissionNotice />
      <PreferenceSwitch
        label="Phone reminders"
        value={settings.enabled}
        onChange={(enabled) =>
          updateSettings({ ...settings, enabled }, enabled ? "ফোনের রিমাইন্ডার চালু 🔔" : "সব রিমাইন্ডার বন্ধ, শান্তিতে থাকো 😴")
        }
      />
      {kindTexts.map((item) => (
        <ReminderKindCard
          key={item.kind}
          label={item.label}
          description={item.description}
          kindSettings={settings.kinds[item.kind]}
          disabled={!settings.enabled}
          onChange={(kindSettings, message) => changeKind(item.kind, kindSettings, message)}
        />
      ))}
      <Button title="View upcoming reminders" onPress={() => router.push("/reminders")} />
      <Button title="Debug tools" variant="outline" onPress={() => router.push("/reminders-debug")} />
    </>
  );
}

const styles = StyleSheet.create({
  help: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
