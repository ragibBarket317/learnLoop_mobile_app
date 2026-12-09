import { StyleSheet, Text, View } from "react-native";

import { colors, fontSize, radius, spacing } from "@/config/theme";
import type { PlanMilestone } from "../../types";
import { MilestoneTimingChip } from "../milestone-timing-chip";

type FocusCardProps = {
  milestone: PlanMilestone;
};

function describeNextStep(milestone: PlanMilestone) {
  const openTasks = milestone.tasks.filter((task) => task.status !== "done");

  if (openTasks.length === 0) {
    if (milestone.gate) return `সব কাজ শেষ! এবার শর্তটা মিলিয়ে নাও: ${milestone.gate}`;
    return "সব কাজ শেষ! মাইলস্টোনে টিক দিয়ে সামনে এগোও 🚀";
  }

  const nextTask = openTasks.find((task) => task.status === "doing") ?? openTasks[0];
  const more = openTasks.length > 1 ? ` (আরও ${openTasks.length - 1}টা)` : "";
  return `এরপর: ${nextTask.title}${more}`;
}

/** The milestone to work on now, and its next task. */
export function FocusCard({ milestone }: FocusCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.label}>এখন এটাতে ফোকাস 🎯</Text>
        <MilestoneTimingChip milestone={milestone} />
      </View>
      <Text style={styles.title}>{milestone.title}</Text>
      <Text style={styles.muted}>{describeNextStep(milestone)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.xs,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: colors.accent,
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: spacing.sm,
  },
  label: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.primary,
  },
  title: {
    fontSize: fontSize.md,
    fontWeight: "700",
    color: colors.foreground,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
