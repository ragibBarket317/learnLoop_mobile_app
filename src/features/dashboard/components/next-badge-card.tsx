import { StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { colors, fontSize, spacing } from "@/config/theme";
import { BadgeIcon } from "@/features/awards/components/badge-icon";
import type { NextBadge } from "@/features/awards/types";
import { getPercent } from "@/lib/percent";

type NextBadgeCardProps = {
  badge: NextBadge;
};

export function NextBadgeCard({ badge }: NextBadgeCardProps) {
  return (
    <Card>
      <View style={styles.row}>
        <BadgeIcon icon={badge.icon} color={colors.primary} />
        <View style={styles.text}>
          <Text style={styles.label}>পরের ব্যাজ</Text>
          <Text style={styles.title}>{badge.title}</Text>
        </View>
      </View>
      <Text style={styles.muted}>{badge.description}</Text>
      <ProgressBar percent={getPercent(badge.current, badge.target)} />
      <Text style={styles.muted}>
        {badge.current}/{badge.target} {badge.unit}
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  text: {
    flex: 1,
  },
  label: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  title: {
    fontSize: fontSize.md,
    fontWeight: "700",
    color: colors.foreground,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
