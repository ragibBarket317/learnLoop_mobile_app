import { StyleSheet, Text, View } from "react-native";

import { colors, fontSize } from "@/config/theme";

type OverviewStatProps = {
  label: string;
  value: string | number;
  hint?: string;
};

/** One number in the course overview, like "লেসন বাকি: 12". */
export function OverviewStat({ label, value, hint }: OverviewStatProps) {
  return (
    <View style={styles.stat}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  stat: {
    width: "48%",
    gap: 2,
  },
  label: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  value: {
    fontSize: fontSize.lg,
    fontWeight: "700",
    color: colors.foreground,
  },
  hint: {
    fontSize: 12,
    color: colors.mutedForeground,
  },
});
