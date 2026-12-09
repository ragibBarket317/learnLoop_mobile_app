import { StyleSheet, View } from "react-native";

import { ProgressBar } from "@/components/ui/progress-bar";
import { colors, radius } from "@/config/theme";
import { getPercent } from "@/lib/percent";

// Past this many lessons the pips get too small to read, so a bar is shown instead.
const MAX_PIPS = 20;

type LessonPipsProps = {
  done: number;
  total: number;
};

/** One mark per lesson in the module: filled when done, like a boss's health bar going down. */
export function LessonPips({ done, total }: LessonPipsProps) {
  if (total > MAX_PIPS) return <ProgressBar percent={getPercent(done, total)} />;

  return (
    <View style={styles.row} accessible accessibilityLabel={`${total}টার মধ্যে ${done}টা লেসন শেষ`}>
      {Array.from({ length: total }, (_, index) => (
        <View key={index} style={[styles.pip, index < done && styles.donePip]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 3,
  },
  pip: {
    flex: 1,
    height: 10,
    borderRadius: radius.sm,
    backgroundColor: colors.muted,
  },
  donePip: {
    backgroundColor: colors.primary,
  },
});
