import { StyleSheet, Text, View } from "react-native";

import { Chip, type ChipTone } from "@/components/ui/chip";
import { colors, fontSize, spacing } from "@/config/theme";
import type { PreviewSlot } from "../../hooks/use-reminder-preview";
import { formatTimeInEnglish } from "../../lib/time-slots";
import type { ReminderKind } from "../../types";

const kindChips: Record<ReminderKind, { label: string; tone: ChipTone }> = {
  goal: { label: "Goal", tone: "highlight" },
  module: { label: "Module", tone: "primary" },
  sleep: { label: "Sleep", tone: "neutral" },
};

type PreviewSlotRowProps = {
  slot: PreviewSlot;
};

/** One reminder: its time, type and the exact text the notification will show. */
export function PreviewSlotRow({ slot }: PreviewSlotRowProps) {
  const isMuted = slot.isPast || !slot.enabled;
  const kindChip = kindChips[slot.kind];

  return (
    <View style={[styles.row, isMuted && styles.muted]}>
      <View style={styles.chips}>
        <Text style={styles.time}>{formatTimeInEnglish(slot.time)}</Text>
        <Chip label={kindChip.label} tone={kindChip.tone} />
        {slot.fullScreen && slot.enabled ? <Chip label="Full screen" tone="warning" /> : null}
        {!slot.enabled ? <Chip label="Off" /> : null}
        {slot.isPast && slot.enabled ? <Chip label="Sent" tone="success" /> : null}
      </View>
      <Text style={styles.title}>{slot.message.title}</Text>
      <Text style={styles.body}>{slot.message.body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: spacing.xs,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  muted: {
    opacity: 0.55,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: spacing.sm,
  },
  time: {
    fontSize: fontSize.md,
    fontWeight: "700",
    color: colors.foreground,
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
