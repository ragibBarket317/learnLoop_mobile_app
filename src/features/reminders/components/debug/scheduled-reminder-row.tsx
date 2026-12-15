import { StyleSheet, Text, View } from "react-native";

import { colors, fontSize, spacing } from "@/config/theme";
import type { ScheduledReminder } from "../../types";

type ScheduledReminderRowProps = {
  reminder: ScheduledReminder;
};

export function ScheduledReminderRow({ reminder }: ScheduledReminderRowProps) {
  const when = new Date(reminder.timestamp).toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <View style={styles.row}>
      <Text style={styles.meta}>
        {when} · {reminder.id}
      </Text>
      <Text style={styles.title}>{reminder.title}</Text>
      <Text style={styles.body}>{reminder.body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: 2,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  meta: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  title: {
    fontSize: fontSize.md,
    fontWeight: "600",
    color: colors.foreground,
  },
  body: {
    fontSize: fontSize.sm,
    color: colors.foreground,
  },
});
