import { DateTimePickerAndroid, type DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { Pressable, StyleSheet, Text } from "react-native";

import { colors, fontSize, radius, spacing } from "@/config/theme";
import { dateToTime, formatTimeInEnglish, timeToDate } from "../../lib/time-slots";

type TimeSlotButtonProps = {
  label: string;
  /** "HH:mm" */
  time: string;
  disabled?: boolean;
  onChange: (time: string) => void;
};

/** Shows a time like "10:30 PM" and opens Android's clock dialog to change it. */
export function TimeSlotButton({ label, time, disabled = false, onChange }: TimeSlotButtonProps) {
  function handlePicked(event: DateTimePickerEvent, date?: Date) {
    if (event.type === "set" && date) onChange(dateToTime(date));
  }

  function openPicker() {
    DateTimePickerAndroid.open({ value: timeToDate(time), mode: "time", is24Hour: false, onChange: handlePicked });
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={openPicker}
      style={[styles.button, disabled && styles.disabled]}
    >
      <Text style={styles.text}>{formatTimeInEnglish(time)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 44,
    minWidth: 96,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.card,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    fontSize: fontSize.md,
    fontWeight: "600",
    color: colors.primary,
  },
});
