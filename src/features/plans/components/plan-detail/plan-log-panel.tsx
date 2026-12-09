import { StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { IconButton } from "@/components/ui/icon-button";
import { colors, fontSize, spacing } from "@/config/theme";
import { useAction } from "@/hooks/use-action";
import { formatTimeAgo } from "@/lib/dates";
import { deleteLog } from "../../api";
import { LOG_KIND_LABELS } from "../../lib/log-kinds";
import type { Plan } from "../../types";
import { AddLogForm } from "./add-log-form";

type PlanLogPanelProps = {
  plan: Plan;
  onChanged: () => void;
};

/** Decisions and updates: why the plan looks the way it does. */
export function PlanLogPanel({ plan, onChanged }: PlanLogPanelProps) {
  const { run } = useAction(onChanged);

  return (
    <Card>
      <Text style={styles.title}>সিদ্ধান্ত আর আপডেট</Text>
      <Text style={styles.muted}>প্ল্যান কেন বদলাল। এটাই প্ল্যানের স্মৃতি 🧠</Text>
      <AddLogForm planId={plan.id} onChanged={onChanged} />

      {plan.logs.map((log) => (
        <View key={log.id} style={styles.log}>
          <View style={styles.logHeader}>
            <Chip label={LOG_KIND_LABELS[log.kind]} tone={log.kind === "checkin" ? "success" : "primary"} />
            <Text style={[styles.muted, styles.time]}>{formatTimeAgo(log.createdAt)}</Text>
            <IconButton icon="close" label="Delete entry" onPress={() => run(() => deleteLog(log.id))} />
          </View>
          <Text style={styles.text}>{log.text}</Text>
        </View>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: fontSize.md,
    fontWeight: "700",
    color: colors.foreground,
  },
  muted: {
    fontSize: 12,
    color: colors.mutedForeground,
  },
  log: {
    gap: spacing.xs,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  logHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  time: {
    flex: 1,
  },
  text: {
    fontSize: fontSize.sm,
    color: colors.foreground,
  },
});
