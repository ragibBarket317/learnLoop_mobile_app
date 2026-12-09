import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { ProgressBar } from "@/components/ui/progress-bar";
import { colors, fontSize, spacing } from "@/config/theme";
import { getDeadlineState, getModuleProgress } from "../../lib/progress";
import type { CourseModule } from "../../types";
import { DeadlineChip } from "../deadline-chip";
import { PredictedDateChip } from "../predicted-date-chip";

type ModuleHeaderProps = {
  courseModule: CourseModule;
  moduleNumber: number;
  predictedDate?: string;
  isCurrent: boolean;
  isExpanded: boolean;
  onToggle: () => void;
};

/** The tappable top of a module: number, title, date, progress, and an arrow to open or close it. */
export function ModuleHeader(props: ModuleHeaderProps) {
  const { courseModule, moduleNumber, predictedDate, isCurrent, isExpanded, onToggle } = props;
  const progress = getModuleProgress(courseModule);
  const deadlineState = getDeadlineState(courseModule);
  const isComplete = deadlineState === "done";
  const showPrediction = deadlineState === "none" && predictedDate !== undefined;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${isExpanded ? "Close" : "Open"} module ${moduleNumber}: ${courseModule.title}`}
      accessibilityState={{ expanded: isExpanded }}
      onPress={onToggle}
      style={styles.header}
    >
      <View style={styles.topRow}>
        <Text style={styles.number}>
          {`Module ${moduleNumber}${isComplete ? " ✓" : ""}${isCurrent ? " · এখন এটা চলছে" : ""}`}
        </Text>
        <Ionicons name={isExpanded ? "chevron-up" : "chevron-down"} size={20} color={colors.mutedForeground} />
      </View>
      <Text style={styles.title}>{courseModule.title}</Text>
      <View style={styles.metaRow}>
        {showPrediction ? (
          <PredictedDateChip date={predictedDate} />
        ) : (
          <DeadlineChip state={deadlineState} targetDate={courseModule.targetDate} />
        )}
        <Text style={styles.count}>
          {progress.done}/{progress.total} লেসন
        </Text>
      </View>
      <ProgressBar percent={progress.percent} color={isComplete ? colors.success : colors.primary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: spacing.sm,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  number: {
    flex: 1,
    fontSize: fontSize.sm,
    fontWeight: "600",
    color: colors.primary,
  },
  title: {
    fontSize: fontSize.lg,
    fontWeight: "700",
    color: colors.foreground,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  count: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
