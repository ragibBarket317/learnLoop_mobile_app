import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

import { IconButton } from "@/components/ui/icon-button";
import { colors, fontSize, spacing } from "@/config/theme";
import type { Lesson } from "../../types";
import { LessonFilesDialog } from "./lesson-files-dialog";
import { LessonNotesDialog } from "./lesson-notes-dialog";

type LessonRowProps = {
  lesson: Lesson;
  isSaving: boolean;
  onToggle: (lesson: Lesson) => void;
  onNotesSaved: () => void;
  /** Reloads the course after a file was uploaded or deleted. */
  onFilesChanged: () => void;
};

/** Tap the row to mark the lesson done, tap again to undo. The clip opens its files, the pen its notes. */
export function LessonRow({ lesson, isSaving, onToggle, onNotesSaved, onFilesChanged }: LessonRowProps) {
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [isFilesOpen, setIsFilesOpen] = useState(false);
  const fileCount = lesson.files?.length ?? 0;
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
        icon={fileCount > 0 ? "attach" : "attach-outline"}
        label={fileCount > 0 ? `Lesson files (${fileCount})` : "Add lesson files"}
        color={fileCount > 0 ? colors.primary : colors.mutedForeground}
        onPress={() => setIsFilesOpen(true)}
      />
      <IconButton
        icon={hasNotes ? "create" : "create-outline"}
        label={hasNotes ? "Edit notes" : "Add notes"}
        color={hasNotes ? colors.primary : colors.mutedForeground}
        onPress={() => setIsNotesOpen(true)}
      />
      {isFilesOpen ? (
        <LessonFilesDialog
          lesson={lesson}
          open
          onClose={() => setIsFilesOpen(false)}
          onChanged={onFilesChanged}
        />
      ) : null}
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
