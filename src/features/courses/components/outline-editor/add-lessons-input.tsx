import { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";

import { IconButton } from "@/components/ui/icon-button";
import { colors, fontSize, radius, spacing } from "@/config/theme";

type AddLessonsInputProps = {
  isSaving: boolean;
  /** Gets one title per non-empty line. */
  onAdd: (titles: string[]) => Promise<boolean>;
};

/** Type one lesson, or paste several lines to add them all at once. */
export function AddLessonsInput({ isSaving, onAdd }: AddLessonsInputProps) {
  const [draft, setDraft] = useState("");

  async function handleAdd() {
    const titles = draft
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    if (titles.length === 0) return;

    const added = await onAdd(titles);
    if (added) setDraft("");
  }

  return (
    <View style={styles.row}>
      <TextInput
        accessibilityLabel="New lesson title"
        value={draft}
        onChangeText={setDraft}
        editable={!isSaving}
        multiline
        placeholder="লেসন যোগ করো, বা কয়েক লাইন একসাথে পেস্ট করো"
        placeholderTextColor={colors.mutedForeground}
        style={styles.input}
      />
      <IconButton icon="add-circle" label="Add lesson" color={colors.primary} disabled={isSaving || !draft.trim()} onPress={handleAdd} />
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
