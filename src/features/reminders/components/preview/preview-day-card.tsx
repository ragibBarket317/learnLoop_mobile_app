import { StyleSheet, Text } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, fontSize } from "@/config/theme";
import { addDays, formatDate, parseDateKey, todayKey } from "@/lib/dates";
import type { PreviewDay } from "../../hooks/use-reminder-preview";
import { PreviewSlotRow } from "./preview-slot-row";

type PreviewDayCardProps = {
  day: PreviewDay;
};

export function PreviewDayCard({ day }: PreviewDayCardProps) {
  return (
    <Card style={styles.card}>
      <Text style={styles.heading} accessibilityRole="header">
        {formatDayHeading(day.date)}
      </Text>
      {day.slots.map((slot) => (
        <PreviewSlotRow key={slot.id} slot={slot} />
      ))}
    </Card>
  );
}

/** "আজ · ১৫ ডিসে", "কাল · ১৬ ডিসে", then weekday names. */
function formatDayHeading(dateKey: string) {
  const today = todayKey();
  if (dateKey === today) return `আজ · ${formatDate(dateKey)}`;
  if (dateKey === addDays(today, 1)) return `কাল · ${formatDate(dateKey)}`;

  const weekday = parseDateKey(dateKey).toLocaleDateString("bn-BD", { weekday: "long" });
  return `${weekday} · ${formatDate(dateKey)}`;
}

const styles = StyleSheet.create({
  card: {
    gap: 4,
  },
  heading: {
    fontSize: fontSize.lg,
    fontWeight: "700",
    color: colors.foreground,
    marginBottom: 4,
  },
});
