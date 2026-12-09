import { StyleSheet, Switch, Text, View } from "react-native";

import { colors, fontSize } from "@/config/theme";

type PreferenceSwitchProps = {
  label: string;
  value: boolean;
  disabled?: boolean;
  onChange: (value: boolean) => void;
};

export function PreferenceSwitch({ label, value, disabled = false, onChange }: PreferenceSwitchProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Switch
        accessibilityLabel={label}
        value={value}
        disabled={disabled}
        onValueChange={onChange}
        trackColor={{ true: colors.primary, false: colors.muted }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 44,
  },
  label: {
    flex: 1,
    fontSize: fontSize.md,
    color: colors.foreground,
  },
});
