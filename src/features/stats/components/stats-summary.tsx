import { StyleSheet, View } from "react-native";

import { getLevelInfo } from "@/features/habits/lib/level";
import type { DailyActivity } from "@/features/habits/types";
import { StatTile } from "./stat-tile";

type StatsSummaryProps = {
  activity: DailyActivity[];
  longestStreak: number;
  xp: number;
};

export function StatsSummary({ activity, longestStreak, xp }: StatsSummaryProps) {
  const lessons = activity.reduce((sum, day) => sum + day.lessonsDone, 0);
  const activeDays = activity.filter((day) => day.lessonsDone > 0).length;

  return (
    <View style={styles.grid}>
      <StatTile label="লেসন শেষ" value={lessons} hint="গত ৬ মাসে" />
      <StatTile label="শেখার দিন" value={activeDays} hint="যেদিন অন্তত একটা লেসন হয়েছে" />
      <StatTile label="সেরা স্ট্রিক" value={`${longestStreak} দিন 🔥`} />
      <StatTile label="লেভেল" value={getLevelInfo(xp).level} hint={`${xp} XP`} />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },
});
