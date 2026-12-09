import { StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, fontSize, radius } from "@/config/theme";

const CHART_HEIGHT = 120;

export type Bar = {
  label: string;
  value: number;
};

type BarChartProps = {
  title: string;
  bars: Bar[];
  /** Read out by screen readers after each value, e.g. "lessons". */
  unit: string;
};

/** A plain bar chart made of Views: bar height = value. No chart library needed. */
export function BarChart({ title, bars, unit }: BarChartProps) {
  const biggest = Math.max(1, ...bars.map((bar) => bar.value));

  return (
    <Card>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.chart}>
        {bars.map((bar, index) => (
          <View
            key={`${index}-${bar.label}`}
            style={styles.column}
            accessible
            accessibilityLabel={`${bar.label}: ${bar.value} ${unit}`}
          >
            <Text style={styles.value}>{bar.value > 0 ? bar.value : ""}</Text>
            <View style={[styles.bar, { height: Math.max((bar.value / biggest) * CHART_HEIGHT, 2) }]} />
            <Text style={styles.label} numberOfLines={1}>
              {bar.label}
            </Text>
          </View>
        ))}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: fontSize.md,
    fontWeight: "700",
    color: colors.foreground,
  },
  chart: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 4,
    marginTop: 8,
  },
  column: {
    flex: 1,
    alignItems: "center",
    gap: 2,
  },
  value: {
    fontSize: 10,
    color: colors.mutedForeground,
  },
  bar: {
    width: "100%",
    backgroundColor: colors.primary,
    borderRadius: radius.sm / 2,
  },
  label: {
    fontSize: 9,
    color: colors.mutedForeground,
  },
});
