import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

import { IconButton } from "@/components/ui/icon-button";
import { colors, fontSize, spacing } from "@/config/theme";
import type { Lesson } from "../../types";
import { LessonNotesDialog } from "./lesson-notes-dialog";

type LessonRowProps = {
  lesson: Lesson;
  isSaving: boolean;
  onToggle: (lesson: Lesson) => void;
  onNotesSaved: () => void;
};

/** Tap the row to mark the lesson done, tap again to undo. The pen opens the lesson's notes. */
export function LessonRow({ lesson, isSaving, onToggle, onNotesSaved }: LessonRowProps) {
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const isDone = lesson.status === "done";
  const hasNotes = Boolean(lesson.notes?.trim());
  const actionLabel = isDone ? `Mark ${lesson.title} as not done` : `Mark ${lesson.title} as done`;

  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityLabel={actionLabel}
        accessibilityState={{ checked: isDone, busy: isSaving }}
        disabled={isSaving}
        onPress={() => onToggle(lesson)}
        style={({ pressed }) => [styles.toggle, pressed && styles.pressed]}
      >
        {isSaving ? (
          <ActivityIndicator size="small" color={colors.primary} />
        ) : (
          <Ionicons
            name={isDone ? "checkmark-circle" : "ellipse-outline"}
            size={24}
            color={isDone ? colors.success : colors.mutedForeground}
          />
        )}
        <Text style={[styles.title, isDone && styles.doneTitle]}>{lesson.title}</Text>
      </Pressable>
      <IconButton
        icon={hasNotes ? "create" : "create-outline"}
        label={hasNotes ? "Edit notes" : "Add notes"}
        color={hasNotes ? colors.primary : colors.mutedForeground}
        onPress={() => setIsNotesOpen(true)}
      />
      {isNotesOpen ? (
        <LessonNotesDialog lesson={lesson} open onClose={() => setIsNotesOpen(false)} onSaved={onNotesSaved} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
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
});
