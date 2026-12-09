import { StyleSheet, Text, View } from "react-native";

import { colors, radius, spacing } from "@/config/theme";

export type ChipTone = "neutral" | "primary" | "success" | "warning" | "danger" | "highlight";

type ChipProps = {
  label: string;
  tone?: ChipTone;
};

const toneColors: Record<ChipTone, { background: string; text: string }> = {
  neutral: { background: colors.muted, text: colors.mutedForeground },
  primary: { background: colors.accent, text: colors.primary },
  success: { background: colors.successSoft, text: colors.success },
  warning: { background: colors.warningSoft, text: colors.warning },
  danger: { background: colors.destructiveSoft, text: colors.destructive },
  highlight: { background: colors.highlight, text: colors.highlightForeground },
};

/** A small status label, like the web app's `<Badge>`. Labels stay English ("Active", "Due Dec 7"). */
export function Chip({ label, tone = "neutral" }: ChipProps) {
  const toneColor = toneColors[tone];

  return (
    <View style={[styles.chip, { backgroundColor: toneColor.background }]}>
      <Text style={[styles.text, { color: toneColor.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    alignSelf: "flex-start",
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  text: {
    fontSize: 12,
    fontWeight: "600",
  },
});
