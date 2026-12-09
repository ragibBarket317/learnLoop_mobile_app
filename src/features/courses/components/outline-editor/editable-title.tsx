import { useState } from "react";
import { StyleSheet, TextInput } from "react-native";

import { colors, fontSize, radius, spacing } from "@/config/theme";

type EditableTitleProps = {
  value: string;
  /** Read out by screen readers, e.g. "Module 2 title". */
  label: string;
  /** Called when the user leaves the box with a changed, non-empty title. */
  onSave: (title: string) => void;
  isBold?: boolean;
};

/** Looks like text, edits like an input. Saves when the keyboard closes or "Done" is pressed. */
export function EditableTitle({ value, label, onSave, isBold = false }: EditableTitleProps) {
  const [draft, setDraft] = useState(value);

  function save() {
    const title = draft.trim();
    if (!title) {
      setDraft(value);
      return;
    }
    if (title !== value) onSave(title);
  }

  return (
    <TextInput
      accessibilityLabel={label}
      value={draft}
      onChangeText={setDraft}
      onBlur={save}
      onSubmitEditing={save}
      returnKeyType="done"
      style={[styles.input, isBold && styles.bold]}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    flex: 1,
    minHeight: 44,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.muted,
    fontSize: fontSize.md,
    color: colors.foreground,
  },
  bold: {
    fontWeight: "700",
  },
});
