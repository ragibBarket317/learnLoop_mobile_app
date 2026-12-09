import { StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { colors, fontSize, radius, spacing } from "@/config/theme";
import { useAction } from "@/hooks/use-action";
import { addTasks, deleteTask, updateMilestone } from "../../api";
import { useTaskStatus } from "../../hooks/use-task-status";
import type { PlanMilestone } from "../../types";
import { AddTaskInput } from "./add-task-input";
import { TaskRow } from "./task-row";

type MilestoneTasksProps = {
  milestone: PlanMilestone;
  onChanged: () => void;
};

/** The open part of a milestone: its gate, tasks, a box to add tasks, and "mark done" once all are ticked. */
export function MilestoneTasks({ milestone, onChanged }: MilestoneTasksProps) {
  const { run, isRunning } = useAction(onChanged);
  const { setTaskStatus, savingTaskId } = useTaskStatus(onChanged);

  const isDone = Boolean(milestone.completedAt);
  const tasksDone = milestone.tasks.filter((task) => task.status === "done").length;
  const allTasksDone = milestone.tasks.length > 0 && tasksDone === milestone.tasks.length;

  return (
    <View style={styles.wrapper}>
      {milestone.gate ? (
        <Text style={styles.gate}>
          <Text style={styles.gateLabel}>শর্ত: </Text>
          {milestone.gate}
        </Text>
      ) : null}

      {milestone.tasks.map((task) => (
        <TaskRow
          key={task.id}
          task={task}
          isSaving={savingTaskId === task.id}
          onStatusChange={setTaskStatus}
          onDelete={(target) => run(() => deleteTask(target.id))}
        />
      ))}

      <AddTaskInput isSaving={isRunning} onAdd={(titles) => run(() => addTasks(milestone.id, titles))} />

      {allTasksDone && !isDone ? (
        <View style={styles.allDone}>
          <Text style={styles.muted}>সব কাজ শেষ! 🎉{milestone.gate ? " শর্তটা পূরণ হয়েছে তো?" : ""}</Text>
          <Button
            title="Mark milestone done"
            isLoading={isRunning}
            onPress={() => run(() => updateMilestone(milestone.id, { done: true }), "মাইলস্টোন খতম! 🚩")}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  gate: {
    padding: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.muted,
    fontSize: fontSize.sm,
    color: colors.foreground,
  },
  gateLabel: {
    fontWeight: "700",
  },
  allDone: {
    gap: spacing.sm,
    marginTop: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.border,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
