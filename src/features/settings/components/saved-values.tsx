import { StyleSheet, Text, View } from "react-native";

import { colors, fontSize, spacing } from "@/config/theme";

type SavedValuesProps = {
  rows: { label: string; value?: string }[];
};

/** Saved settings shown read-only, like "API key: ••••1234". */
export function SavedValues({ rows }: SavedValuesProps) {
  return (
    <View style={styles.list}>
      {rows.map((row) => (
        <View key={row.label} style={styles.row}>
          <Text style={styles.label}>{row.label}</Text>
          <Text style={styles.value} selectable>
            {row.value ?? "-"}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.xs,
  },
  row: {
    flexDirection: "row",
    gap: spacing.md,
  },
  label: {
    width: 90,
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  value: {
    flex: 1,
    fontSize: fontSize.sm,
    fontWeight: "600",
    color: colors.foreground,
  },
});
