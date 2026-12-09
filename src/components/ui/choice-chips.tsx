import { Pressable, ScrollView, StyleSheet, Text } from "react-native";

import { colors, fontSize, radius, spacing } from "@/config/theme";

export type Choice<T extends string> = {
  value: T;
  label: string;
};

type ChoiceChipsProps<T extends string> = {
  /** Read out by screen readers, e.g. "Course status". */
  label: string;
  choices: Choice<T>[];
  value: T;
  onChange: (value: T) => void;
};

/** A row of pills where one is picked: filters, tabs and small "select" fields. */
export function ChoiceChips<T extends string>({ label, choices, value, onChange }: ChoiceChipsProps<T>) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
      accessibilityRole="radiogroup"
      accessibilityLabel={label}
    >
      {choices.map((choice) => {
        const isSelected = choice.value === value;

        return (
          <Pressable
            key={choice.value}
            accessibilityRole="radio"
            accessibilityState={{ selected: isSelected }}
            accessibilityLabel={choice.label}
            onPress={() => onChange(choice.value)}
            style={[styles.chip, isSelected && styles.selected]}
          >
            <Text style={[styles.text, isSelected && styles.selectedText]}>{choice.label}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: spacing.sm,
  },
  chip: {
    minHeight: 40,
    justifyContent: "center",
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  selected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  text: {
    fontSize: fontSize.sm,
    fontWeight: "600",
    color: colors.foreground,
  },
  selectedText: {
    color: colors.primaryForeground,
  },
});
