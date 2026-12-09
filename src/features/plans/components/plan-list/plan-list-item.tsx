import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { colors, fontSize } from "@/config/theme";
import { getPlanProgress } from "../../lib/plan-progress";
import type { Plan } from "../../types";
import { PlanStatusChip } from "../plan-status-chip";

type PlanListItemProps = {
  plan: Plan;
};

export function PlanListItem({ plan }: PlanListItemProps) {
  const progress = getPlanProgress(plan);

  function openPlan() {
    router.push({ pathname: "/plans/[planId]", params: { planId: plan.id } });
  }

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Open ${plan.title}`} onPress={openPlan}>
      <Card>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={2}>
            {plan.title}
          </Text>
          <PlanStatusChip status={plan.status} />
        </View>
        <Text style={styles.muted} numberOfLines={2}>
          {plan.goal}
        </Text>
        <ProgressBar percent={progress.percent} />
        <Text style={styles.muted}>
          {progress.milestonesDone}/{progress.milestonesTotal} মাইলস্টোন · {progress.tasksDone}/
          {progress.tasksTotal} টাস্ক
        </Text>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: fontSize.lg,
    fontWeight: "700",
    color: colors.foreground,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
