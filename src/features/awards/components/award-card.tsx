import Ionicons from "@expo/vector-icons/Ionicons";
import type { Ref } from "react";
import { StyleSheet, Text, View, type HostInstance } from "react-native";

import { colors, fontSize, radius, spacing } from "@/config/theme";
import { formatDate } from "@/lib/dates";
import type { AwardType } from "../types";

type AwardCardProps = {
  /** Lets ShareAwardButton take a picture of this card. */
  ref?: Ref<HostInstance>;
  type: AwardType;
  title: string;
  courseTitle: string;
  lessonsCount: number;
  daysTaken?: number;
  /** "YYYY-MM-DD" */
  earnedAt: string;
};

/** The certificate-like card for a finished module or course, the same as the web app's. */
export function AwardCard({ ref, type, title, courseTitle, lessonsCount, daysTaken, earnedAt }: AwardCardProps) {
  const isCourse = type === "course";

  return (
    // collapsable={false} keeps this View on Android, so it can be captured as an image.
    <View ref={ref} collapsable={false} style={[styles.card, isCourse ? styles.courseBorder : styles.moduleBorder]}>
      <View style={styles.topRow}>
        <View style={[styles.iconCircle, isCourse ? styles.courseCircle : styles.moduleCircle]}>
          <Ionicons
            name={isCourse ? "school" : "ribbon"}
            size={22}
            color={isCourse ? colors.highlightForeground : colors.primaryForeground}
          />
        </View>
        <Text style={styles.brand}>LearnLoop</Text>
      </View>

      <Text style={styles.muted}>{isCourse ? "কোর্স সম্পূর্ণ 🎓" : "মডিউল সম্পূর্ণ 🏆"}</Text>
      <Text style={styles.title}>{title}</Text>
      {isCourse ? null : <Text style={styles.muted}>{courseTitle}</Text>}

      <View style={styles.statsRow}>
        <Text style={styles.stat}>{lessonsCount}টা লেসন</Text>
        {daysTaken !== undefined ? <Text style={styles.stat}>{daysTaken} দিনে</Text> : null}
        <Text style={styles.muted}>{formatDate(earnedAt)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.sm,
    padding: spacing.xl,
    borderRadius: radius.lg,
    borderWidth: 2,
    backgroundColor: colors.card,
  },
  courseBorder: {
    borderColor: colors.highlight,
  },
  moduleBorder: {
    borderColor: colors.accent,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.sm,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  courseCircle: {
    backgroundColor: colors.highlight,
  },
  moduleCircle: {
    backgroundColor: colors.primary,
  },
  brand: {
    fontSize: fontSize.sm,
    fontWeight: "800",
    color: colors.mutedForeground,
  },
  title: {
    alignSelf: "flex-start",
    fontSize: fontSize.xl,
    fontWeight: "800",
    color: colors.highlightForeground,
    backgroundColor: colors.highlight,
    paddingHorizontal: spacing.xs,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  statsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: spacing.lg,
    marginTop: spacing.sm,
  },
  stat: {
    fontSize: fontSize.sm,
    fontWeight: "700",
    color: colors.foreground,
  },
});
