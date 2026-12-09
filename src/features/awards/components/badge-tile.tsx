import { StyleSheet, Text, View } from "react-native";

import { colors, fontSize, radius, spacing } from "@/config/theme";
import type { Badge } from "../types";
import { BadgeIcon } from "./badge-icon";

type BadgeTileProps = {
  badge: Badge;
};

/** An earned badge gets the highlighter; a locked one stays grey. */
export function BadgeTile({ badge }: BadgeTileProps) {
  const isEarned = Boolean(badge.earnedAt);

  return (
    <View
      style={[styles.tile, isEarned ? styles.earned : styles.locked]}
      accessibilityLabel={`${badge.title}${isEarned ? "" : " (locked)"}`}
    >
      <BadgeIcon icon={badge.icon} color={isEarned ? colors.highlightForeground : colors.mutedForeground} />
      <Text style={styles.title} numberOfLines={2}>
        {badge.title}
      </Text>
      <Text style={styles.description} numberOfLines={3}>
        {badge.description}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    width: "48%",
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    gap: 4,
    alignItems: "center",
  },
  earned: {
    backgroundColor: colors.highlight,
    borderColor: colors.highlight,
  },
  locked: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    opacity: 0.6,
  },
  title: {
    fontSize: fontSize.md,
    fontWeight: "700",
    color: colors.foreground,
    textAlign: "center",
  },
  description: {
    fontSize: 12,
    color: colors.foreground,
    textAlign: "center",
  },
});
