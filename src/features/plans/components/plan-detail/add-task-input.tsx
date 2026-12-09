import { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";

import { IconButton } from "@/components/ui/icon-button";
import { colors, fontSize, radius, spacing } from "@/config/theme";

type AddTaskInputProps = {
  isSaving: boolean;
  /** Gets one title per line; list markers like "- " are removed. */
  onAdd: (titles: string[]) => Promise<boolean>;
};

/** One task per line also works: pasting several lines adds them all. */
export function AddTaskInput({ isSaving, onAdd }: AddTaskInputProps) {
  const [draft, setDraft] = useState("");

  async function handleAdd() {
    const titles = draft
      .split(/\r?\n/)
      .map((line) => line.replace(/^[-*•]\s*/, "").trim())
      .filter(Boolean);
    if (titles.length === 0) return;

    const added = await onAdd(titles);
    if (added) setDraft("");
  }

  return (
    <View style={styles.row}>
      <TextInput
        accessibilityLabel="New task"
        value={draft}
        onChangeText={setDraft}
        editable={!isSaving}
        multiline
        placeholder="একটা কাজ যোগ করো"
        placeholderTextColor={colors.mutedForeground}
        style={styles.input}
      />
      <IconButton
        icon="add-circle"
        label="Add task"
        color={colors.primary}
        disabled={isSaving || !draft.trim()}
        onPress={handleAdd}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  input: {
    flex: 1,
    minHeight: 44,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.border,
    fontSize: fontSize.md,
    color: colors.foreground,
  },
});
