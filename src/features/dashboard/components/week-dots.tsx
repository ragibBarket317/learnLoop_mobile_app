import { StyleSheet, Text, View } from "react-native";

import { colors, radius } from "@/config/theme";
import type { DailyActivity } from "@/features/habits/types";
import { parseDateKey } from "@/lib/dates";

type WeekDotsProps = {
  days: DailyActivity[];
  dailyGoal: number;
};

/** One dot per day of the last week: filled when the daily goal was reached. */
export function WeekDots({ days, dailyGoal }: WeekDotsProps) {
  return (
    <View style={styles.row}>
      {days.map((day) => {
        const goalReached = day.lessonsDone >= dailyGoal;
        const dayLetter = parseDateKey(day.date).toLocaleDateString("en-US", { weekday: "narrow" });

        return (
          <View key={day.date} style={styles.day}>
            <View style={[styles.dot, goalReached ? styles.dotDone : styles.dotEmpty]} />
            <Text style={styles.letter}>{dayLetter}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  day: {
    alignItems: "center",
    gap: 4,
  },
  dot: {
    width: 22,
    height: 22,
    borderRadius: radius.full,
  },
  dotDone: {
    backgroundColor: colors.warning,
  },
  dotEmpty: {
    backgroundColor: colors.muted,
  },
  letter: {
    fontSize: 12,
    color: colors.mutedForeground,
  },
});
