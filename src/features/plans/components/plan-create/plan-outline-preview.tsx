import { StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, fontSize, spacing } from "@/config/theme";
import { formatDate } from "@/lib/dates";
import type { MilestoneInput } from "../../types";

type PlanOutlinePreviewProps = {
  milestones: MilestoneInput[];
};

/** Shows how the outline was read, so mistakes are caught before saving. */
export function PlanOutlinePreview({ milestones }: PlanOutlinePreviewProps) {
  const taskCount = milestones.reduce((total, milestone) => total + milestone.tasks.length, 0);

  return (
    <Card>
      <Text style={styles.title}>Preview</Text>
      <Text style={styles.muted}>
        {milestones.length === 0
          ? "মাইলস্টোন লিখলে এখানে দেখা যাবে।"
          : `${milestones.length}টা মাইলস্টোন, ${taskCount}টা কাজ`}
      </Text>

      {milestones.map((milestone, index) => (
        <View key={`${index}-${milestone.title}`} style={styles.milestone}>
          <Text style={styles.milestoneTitle}>
            {index + 1}. {milestone.title}
            {milestone.targetDate ? ` · ${formatDate(milestone.targetDate)}` : ""}
          </Text>
          {milestone.tasks.map((task, taskIndex) => (
            <Text key={`${taskIndex}-${task}`} style={styles.task}>
              • {task}
            </Text>
          ))}
          {milestone.gate ? <Text style={styles.gate}>শর্ত: {milestone.gate}</Text> : null}
        </View>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: fontSize.lg,
    fontWeight: "700",
    color: colors.foreground,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  milestone: {
    gap: 2,
    paddingTop: spacing.sm,
  },
  milestoneTitle: {
    fontSize: fontSize.md,
    fontWeight: "700",
    color: colors.foreground,
  },
  task: {
    paddingLeft: spacing.md,
    fontSize: fontSize.sm,
    color: colors.foreground,
  },
  gate: {
    paddingLeft: spacing.md,
    fontSize: fontSize.sm,
    color: colors.primary,
  },
});
