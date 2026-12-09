import DateTimePicker, { DateTimePickerAndroid, type DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { Platform, Pressable, StyleSheet, Text, TextInput } from "react-native";

import { colors, fontSize, radius, spacing } from "@/config/theme";
import { formatDateInEnglish, parseDateKey, toDateKey, todayKey } from "@/lib/dates";

type DatePickerControlProps = {
  label: string;
  /** "YYYY-MM-DD", or "" when no date is picked. */
  value: string;
  onChange: (value: string) => void;
};

/**
 * Each platform picks dates its own way:
 * Android opens a calendar dialog, iOS shows a small date button, and the browser gets a text box.
 */
export function DatePickerControl({ label, value, onChange }: DatePickerControlProps) {
  if (Platform.OS === "web") {
    return (
      <TextInput
        accessibilityLabel={label}
        value={value}
        onChangeText={onChange}
        placeholder="2027-01-31"
        placeholderTextColor={colors.mutedForeground}
        style={styles.box}
      />
    );
  }

  function handlePicked(event: DateTimePickerEvent, date?: Date) {
    if (event.type === "set" && date) onChange(toDateKey(date));
  }

  if (Platform.OS === "ios" && value) {
    return (
      <DateTimePicker
        accessibilityLabel={label}
        value={parseDateKey(value)}
        mode="date"
        display="compact"
        onChange={handlePicked}
        style={styles.iosPicker}
      />
    );
  }

  function openPicker() {
    if (Platform.OS === "android") {
      DateTimePickerAndroid.open({ value: parseDateKey(value || todayKey()), mode: "date", onChange: handlePicked });
    } else {
      // iOS: picking a first date shows the compact picker above.
      onChange(todayKey());
    }
  }

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={openPicker} style={styles.box}>
      <Text style={value ? styles.valueText : styles.placeholder}>
        {value ? formatDateInEnglish(value) : "Pick a date"}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: {
    flex: 1,
    minHeight: 48,
    justifyContent: "center",
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    fontSize: fontSize.md,
    color: colors.foreground,
  },
  iosPicker: {
    alignSelf: "flex-start",
  },
  valueText: {
    fontSize: fontSize.md,
    color: colors.foreground,
  },
  placeholder: {
    fontSize: fontSize.md,
    color: colors.mutedForeground,
  },
});
