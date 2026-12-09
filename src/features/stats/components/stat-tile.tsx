import { StyleSheet, Text } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, fontSize } from "@/config/theme";

type StatTileProps = {
  label: string;
  value: string | number;
  hint?: string;
};

export function StatTile({ label, value, hint }: StatTileProps) {
  return (
    <Card style={styles.tile}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  tile: {
    width: "48%",
    gap: 2,
  },
  label: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  value: {
    fontSize: fontSize.xl,
    fontWeight: "800",
    color: colors.primary,
  },
  hint: {
    fontSize: 12,
    color: colors.mutedForeground,
  },
});
