import { StyleSheet, View } from "react-native";

import { colors, radius } from "@/config/theme";

type ProgressBarProps = {
  /** 0 to 100 */
  percent: number;
  color?: string;
};

export function ProgressBar({ percent, color = colors.primary }: ProgressBarProps) {
  const safePercent = Math.min(100, Math.max(0, percent));

  return (
    <View
      style={styles.track}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: safePercent }}
    >
      <View style={[styles.fill, { width: `${safePercent}%`, backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 8,
    borderRadius: radius.full,
    backgroundColor: colors.muted,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: radius.full,
  },
});
