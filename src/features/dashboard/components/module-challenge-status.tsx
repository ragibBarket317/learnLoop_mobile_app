import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { colors, fontSize, spacing } from "@/config/theme";
import { XP_REWARDS } from "@/features/habits/lib/level";
import type { ModuleChallenge } from "../types";

type ModuleChallengeStatusProps = {
  challenge: ModuleChallenge;
};

function describeDaysLeft(daysLeft: number) {
  if (daysLeft === 0) return "আজই ডেডলাইন! 😱";
  if (daysLeft === 1) return "কালই ডেডলাইন!";
  return `আর ${daysLeft} দিন বাকি`;
}

export function ModuleChallengeStatus({ challenge }: ModuleChallengeStatusProps) {
  if (challenge.state === "no_deadline") {
    return (
      <View style={styles.wrapper}>
        <Text style={styles.muted}>
          ডেডলাইন ছাড়া চ্যালেঞ্জ জমে না! একটা ডেডলাইন দাও, সময়মতো শেষ করলে +{XP_REWARDS.moduleOnTime} বোনাস XP।
        </Text>
        <Button
          title="Set deadlines"
          variant="outline"
          onPress={() => router.push({ pathname: "/courses/[courseId]", params: { courseId: challenge.courseId } })}
        />
      </View>
    );
  }

  if (challenge.state === "overdue") {
    return (
      <Text style={styles.muted}>
        <Text style={styles.danger}>ডেডলাইন {-challenge.daysLeft} দিন আগে পার হয়ে গেছে 😬 </Text>
        বোনাস হাতছাড়া, কিন্তু প্রতিটা লেসনই গোনা হয়। এই সপ্তাহেই শেষ করে ফেলো।
      </Text>
    );
  }

  return (
    <View style={styles.wrapper}>
      <Text style={styles.strong}>⏰ {describeDaysLeft(challenge.daysLeft)}</Text>
      <Text style={styles.muted}>দিনে {challenge.lessonsPerDay}টা করে লেসন করলেই জয়</Text>
      <Text style={styles.muted}>🎁 +{XP_REWARDS.moduleOnTime} XP অন-টাইম বোনাস</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  strong: {
    fontSize: fontSize.sm,
    fontWeight: "700",
    color: colors.foreground,
  },
  danger: {
    fontWeight: "700",
    color: colors.destructive,
  },
});
