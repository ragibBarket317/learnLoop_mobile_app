import { StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, fontSize, spacing } from "@/config/theme";
import type { ModuleChallenge } from "../types";
import { LessonPips } from "./lesson-pips";
import { ModuleChallengeStatus } from "./module-challenge-status";

type ModuleChallengeCardProps = {
  challenge: ModuleChallenge;
};

/** The current module as a race against its deadline. */
export function ModuleChallengeCard({ challenge }: ModuleChallengeCardProps) {
  return (
    <Card>
      <View style={styles.row}>
        <Text style={styles.label}>মডিউল চ্যালেঞ্জ ⚔️</Text>
        <Text style={[styles.muted, styles.course]} numberOfLines={1}>
          {challenge.courseTitle}
        </Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.title}>
          মডিউল {challenge.moduleNumber}: {challenge.moduleTitle}
        </Text>
        <Text style={styles.muted}>
          <Text style={styles.left}>{challenge.lessonsLeft}</Text> বাকি
        </Text>
      </View>
      <LessonPips done={challenge.lessonsDone} total={challenge.lessonsTotal} />
      <ModuleChallengeStatus challenge={challenge} />
    </Card>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  label: {
    fontSize: fontSize.sm,
    fontWeight: "700",
    color: colors.primary,
  },
  course: {
    flexShrink: 1,
  },
  title: {
    flex: 1,
    fontSize: fontSize.md,
    fontWeight: "700",
    color: colors.foreground,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  left: {
    fontSize: fontSize.xl,
    fontWeight: "800",
    color: colors.foreground,
  },
});
