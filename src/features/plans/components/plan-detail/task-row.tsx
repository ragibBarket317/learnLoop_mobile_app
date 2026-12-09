import Ionicons from "@expo/vector-icons/Ionicons";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

import { IconButton } from "@/components/ui/icon-button";
import { colors, fontSize, radius, spacing } from "@/config/theme";
import type { PlanTask, PlanTaskStatus } from "../../types";

type TaskRowProps = {
  task: PlanTask;
  isSaving: boolean;
  onStatusChange: (task: PlanTask, status: PlanTaskStatus) => void;
  onDelete: (task: PlanTask) => void;
};

/** Tap to tick the task off. "Start" marks it as the one being worked on now. */
export function TaskRow({ task, isSaving, onStatusChange, onDelete }: TaskRowProps) {
  const isDone = task.status === "done";
  const isDoing = task.status === "doing";

  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityLabel={isDone ? `Mark ${task.title} as not done` : `Mark ${task.title} as done`}
        accessibilityState={{ checked: isDone, busy: isSaving }}
        disabled={isSaving}
        onPress={() => onStatusChange(task, isDone ? "todo" : "done")}
        style={({ pressed }) => [styles.toggle, pressed && styles.pressed]}
      >
        {isSaving ? (
          <ActivityIndicator size="small" color={colors.primary} />
        ) : (
          <Ionicons
            name={isDone ? "checkbox" : "square-outline"}
            size={22}
            color={isDone ? colors.success : colors.mutedForeground}
          />
        )}
        <Text style={[styles.title, isDone && styles.doneTitle]}>{task.title}</Text>
      </Pressable>

      {isDone ? null : (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isDoing ? "Stop working on this" : "Start working on this"}
          disabled={isSaving}
          onPress={() => onStatusChange(task, isDoing ? "todo" : "doing")}
          style={[styles.doing, isDoing && styles.doingActive]}
        >
          <Text style={[styles.doingText, isDoing && styles.doingActiveText]}>{isDoing ? "Doing" : "Start"}</Text>
        </Pressable>
      )}
      <IconButton icon="trash-outline" label="Delete task" onPress={() => onDelete(task)} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  toggle: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: spacing.sm,
    minHeight: 44,
  },
  pressed: {
    opacity: 0.6,
  },
  title: {
    flex: 1,
    fontSize: fontSize.md,
    color: colors.foreground,
  },
  doneTitle: {
    color: colors.mutedForeground,
    textDecorationLine: "line-through",
  },
  doing: {
    minHeight: 32,
    justifyContent: "center",
    paddingHorizontal: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  doingActive: {
    backgroundColor: colors.highlight,
    borderColor: colors.highlight,
  },
  doingText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.mutedForeground,
  },
  doingActiveText: {
    color: colors.highlightForeground,
  },
});
