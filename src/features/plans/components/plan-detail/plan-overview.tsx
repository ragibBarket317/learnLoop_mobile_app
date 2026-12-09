import { StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { colors, fontSize, spacing } from "@/config/theme";
import { formatDate } from "@/lib/dates";
import { getCurrentMilestone, getPlanProgress } from "../../lib/plan-progress";
import type { Plan } from "../../types";
import { PlanStatusChip } from "../plan-status-chip";
import { CopyForChatButton } from "./copy-for-chat-button";
import { FocusCard } from "./focus-card";
import { PlanActionsMenu } from "./plan-actions-menu";

type PlanOverviewProps = {
  plan: Plan;
  onChanged: () => void;
};

export function PlanOverview({ plan, onChanged }: PlanOverviewProps) {
  const progress = getPlanProgress(plan);
  const current = getCurrentMilestone(plan);
  const dates = `📅 ${formatDate(plan.startDate)}${plan.targetDate ? ` → ${formatDate(plan.targetDate)}` : ""}`;

  return (
    <Card style={styles.card}>
      <View style={styles.topRow}>
        <PlanStatusChip status={plan.status} />
        <PlanActionsMenu plan={plan} onChanged={onChanged} />
      </View>
      <Text style={styles.title} accessibilityRole="header">
        {plan.title}
      </Text>
      {plan.goal ? <Text style={styles.goal}>🎯 {plan.goal}</Text> : null}

      <View style={styles.facts}>
        <Text style={styles.muted}>{dates}</Text>
        {plan.weeklyHours ? <Text style={styles.muted}>⏰ সপ্তাহে {plan.weeklyHours} ঘণ্টা</Text> : null}
        <Text style={styles.muted}>
          🚩 {progress.milestonesDone}/{progress.milestonesTotal} মাইলস্টোন
        </Text>
        <Text style={styles.muted}>
          ✅ {progress.tasksDone}/{progress.tasksTotal} কাজ
        </Text>
      </View>

      <ProgressBar percent={progress.percent} color={plan.status === "completed" ? colors.success : colors.primary} />
      {current ? <FocusCard milestone={current} /> : null}
      <CopyForChatButton plan={plan} />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.sm,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: fontSize.xl,
    fontWeight: "800",
    color: colors.foreground,
  },
  goal: {
    fontSize: fontSize.md,
    color: colors.foreground,
  },
  facts: {
    flexDirection: "row",
    flexWrap: "wrap",
    columnGap: spacing.md,
    rowGap: spacing.xs,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
