import { StyleSheet, Text } from "react-native";

import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { colors, fontSize } from "@/config/theme";
import { getLevelInfo } from "@/features/habits/lib/level";
import { getPercent } from "@/lib/percent";

type DailyGoalCardProps = {
  lessonsToday: number;
  dailyGoal: number;
  xp: number;
};

/** Today's goal and the user's level, side by side in one card. */
export function DailyGoalCard({ lessonsToday, dailyGoal, xp }: DailyGoalCardProps) {
  const goalReached = lessonsToday >= dailyGoal;
  const level = getLevelInfo(xp);

  return (
    <Card>
      <Text style={styles.title}>আজকের টার্গেট</Text>
      <ProgressBar percent={getPercent(lessonsToday, dailyGoal)} color={colors.success} />
      <Text style={styles.muted}>
        {goalReached
          ? `টার্গেট ফিনিশ! আজ ${lessonsToday}টা লেসন 🔥`
          : `${lessonsToday}/${dailyGoal} লেসন। আর ${dailyGoal - lessonsToday}টা বাকি!`}
      </Text>

      <Text style={[styles.title, styles.levelTitle]}>Level {level.level}</Text>
      <ProgressBar percent={level.percent} />
      <Text style={styles.muted}>
        {level.xpIntoLevel}/{level.xpPerLevel} XP · মোট {xp} XP
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: fontSize.md,
    fontWeight: "700",
    color: colors.foreground,
  },
  levelTitle: {
    marginTop: 8,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
