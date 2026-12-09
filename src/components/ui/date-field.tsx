import { StyleSheet, Text, View } from "react-native";

import { colors, fontSize, spacing } from "@/config/theme";
import { DatePickerControl } from "./date-picker-control";
import { IconButton } from "./icon-button";

type DateFieldProps = {
  label: string;
  /** "YYYY-MM-DD", or "" when no date is picked. */
  value: string;
  onChange: (value: string) => void;
  /** Shows a button to remove the date. */
  canClear?: boolean;
};

export function DateField({ label, value, onChange, canClear = true }: DateFieldProps) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.row}>
        <DatePickerControl label={label} value={value} onChange={onChange} />
        {canClear && value ? <IconButton icon="close-circle-outline" label={`Clear ${label}`} onPress={() => onChange("")} /> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs,
  },
  label: {
    fontSize: fontSize.sm,
    fontWeight: "600",
    color: colors.foreground,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
});
