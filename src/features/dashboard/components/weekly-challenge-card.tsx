import { StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { colors, fontSize, spacing } from "@/config/theme";
import { getPercent } from "@/lib/percent";
import type { WeeklyChallenge } from "../types";

type WeeklyChallengeCardProps = {
  challenge: WeeklyChallenge;
};

function getMessage(challenge: WeeklyChallenge) {
  if (challenge.beaten) return "চ্যালেঞ্জ জিতে গেছ! 🏆 এখন যা করবে সব নতুন রেকর্ড।";

  const left = challenge.target - challenge.thisWeek;
  if (challenge.lastWeek === 0) return `আর ${left}টা লেসন হলেই এই সপ্তাহের চ্যালেঞ্জ কমপ্লিট।`;
  return `আর ${left}টা লেসন হলেই আগের সপ্তাহ (${challenge.lastWeek}) হেরে ভূত 👻`;
}

/** "Beat last week": lessons in the last 7 days against the 7 before. */
export function WeeklyChallengeCard({ challenge }: WeeklyChallengeCardProps) {
  const percent = getPercent(Math.min(challenge.thisWeek, challenge.target), challenge.target);

  return (
    <Card>
      <Text style={styles.label}>গত সপ্তাহকে হারাও 🥊</Text>
      <View style={styles.row}>
        <Text style={[styles.count, challenge.beaten && styles.beaten]}>{challenge.thisWeek}</Text>
        <Text style={styles.muted}>/ {challenge.target} লেসন</Text>
        {challenge.beaten ? <Text style={styles.count}>🏆</Text> : null}
      </View>
      <ProgressBar percent={percent} color={challenge.beaten ? colors.success : colors.primary} />
      <Text style={styles.muted}>{getMessage(challenge)}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: fontSize.sm,
    fontWeight: "700",
    color: colors.mutedForeground,
  },
  row: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: spacing.xs,
  },
  count: {
    fontSize: fontSize.xxl,
    fontWeight: "800",
    color: colors.foreground,
  },
  beaten: {
    color: colors.highlightForeground,
    backgroundColor: colors.highlight,
    paddingHorizontal: spacing.xs,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
