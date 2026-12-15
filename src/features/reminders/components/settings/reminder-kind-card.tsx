import { StyleSheet, Text, View } from "react-native";

import { colors, fontSize, radius, spacing } from "@/config/theme";
import { PreferenceSwitch } from "@/features/settings/components/preference-switch";
import type { ReminderKindSettings } from "../../types";
import { TimeSlotButton } from "./time-slot-button";

type ReminderKindCardProps = {
  label: string;
  description: string;
  kindSettings: ReminderKindSettings;
  disabled: boolean;
  onChange: (kindSettings: ReminderKindSettings, successMessage: string) => void;
};

/** One reminder type (goal, module, sleep): on or off, its times and full screen. */
export function ReminderKindCard({ label, description, kindSettings, disabled, onChange }: ReminderKindCardProps) {
  const isOff = disabled || !kindSettings.enabled;

  function changeTime(slot: number, time: string) {
    const times = [...kindSettings.times];
    times[slot] = time;
    onChange({ ...kindSettings, times }, "সময় বদলে গেছে ⏰");
  }

  return (
    <View style={styles.box}>
      <PreferenceSwitch
        label={label}
        value={kindSettings.enabled}
        disabled={disabled}
        onChange={(enabled) => onChange({ ...kindSettings, enabled }, enabled ? "রিমাইন্ডার চালু 🔔" : "রিমাইন্ডার বন্ধ 🔕")}
      />
      <Text style={styles.description}>{description}</Text>
      <View style={styles.times}>
        {kindSettings.times.map((time, slot) => (
          <TimeSlotButton
            key={slot}
            label={`Change ${label} time ${slot + 1}`}
            time={time}
            disabled={isOff}
            onChange={(newTime) => changeTime(slot, newTime)}
          />
        ))}
      </View>
      <PreferenceSwitch
        label="Full screen"
        value={kindSettings.fullScreen}
        disabled={isOff}
        onChange={(fullScreen) =>
          onChange({ ...kindSettings, fullScreen }, fullScreen ? "এবার ফুল-স্ক্রিনে আসবে 📱" : "সাধারণ নোটিফিকেশনে আসবে")
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    gap: spacing.sm,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
  },
  description: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  times: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
});
