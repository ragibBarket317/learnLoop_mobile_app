import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, fontSize, radius, spacing } from "@/config/theme";
import type { DailyActivity } from "@/features/habits/types";
import type { User } from "@/features/user/types";
import { WeekDots } from "./week-dots";

type StreakCardProps = {
  user: User;
  lastSevenDays: DailyActivity[];
};

export function StreakCard({ user, lastSevenDays }: StreakCardProps) {
  const { current, longest, freezesLeft } = user.streak;

  return (
    <Card>
      <View style={styles.row}>
        <Ionicons name="flame" size={32} color={colors.warning} />
        {/* The streak number is one of the few things that gets the highlighter. */}
        <Text style={styles.number}>{current}</Text>
        <Text style={styles.label}>দিনের স্ট্রিক</Text>
      </View>
      <Text style={styles.muted}>
        সেরা: {longest} দিন · Freeze বাকি: {freezesLeft}
      </Text>
      <WeekDots days={lastSevenDays} dailyGoal={user.dailyGoal} />
    </Card>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  number: {
    fontSize: fontSize.xxl,
    fontWeight: "800",
    color: colors.highlightForeground,
    backgroundColor: colors.highlight,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
    overflow: "hidden",
  },
  label: {
    fontSize: fontSize.lg,
    fontWeight: "600",
    color: colors.foreground,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
