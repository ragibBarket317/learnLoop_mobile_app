import { Linking, StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { colors, fontSize, spacing } from "@/config/theme";
import { useCourseStatus } from "../../hooks/use-course-status";
import type { LearningPace } from "../../lib/predict-finish";
import { getCourseProgress } from "../../lib/progress";
import type { Course } from "../../types";
import { CourseStatusChip } from "../course-status-chip";
import { CourseActionsMenu } from "./course-actions-menu";
import { DraftNotice } from "./draft-notice";
import { FinishStats } from "./finish-stats";
import { OverviewStat } from "./overview-stat";

type CourseOverviewProps = {
  course: Course;
  pace: LearningPace;
  predictedDate: string | null;
  onChanged: () => void;
};

export function CourseOverview({ course, pace, predictedDate, onChanged }: CourseOverviewProps) {
  const progress = getCourseProgress(course);
  const { changeStatus, isChanging } = useCourseStatus(course.id, onChanged);

  return (
    <Card style={styles.card}>
      <View style={styles.topRow}>
        <CourseStatusChip status={course.status} />
        <CourseActionsMenu course={course} onChanged={onChanged} />
      </View>
      <Text style={styles.title} accessibilityRole="header">
        {course.title}
      </Text>
      {course.author ? <Text style={styles.muted}>{course.author}-এর কোর্স</Text> : null}
      {course.sourceUrl ? (
        <Text style={styles.link} accessibilityRole="link" onPress={() => Linking.openURL(course.sourceUrl ?? "")}>
          কোর্স পেজ খোলো ↗
        </Text>
      ) : null}

      {course.status === "draft" ? (
        <DraftNotice isStarting={isChanging} onStart={() => changeStatus("active")} />
      ) : null}

      <View style={styles.percentRow}>
        <Text style={styles.percent}>{progress.percent}%</Text>
      </View>
      <ProgressBar percent={progress.percent} />

      <View style={styles.stats}>
        <OverviewStat label="লেসন শেষ" value={`${progress.total}টার মধ্যে ${progress.done}টা`} />
        <OverviewStat label="লেসন বাকি" value={progress.remaining} />
        <FinishStats predictedDate={predictedDate} targetEndDate={course.targetEndDate} pace={pace} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: fontSize.xl,
    fontWeight: "800",
    color: colors.foreground,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  link: {
    fontSize: fontSize.sm,
    fontWeight: "600",
    color: colors.primary,
  },
  percentRow: {
    alignItems: "flex-end",
  },
  percent: {
    fontSize: fontSize.xxl,
    fontWeight: "800",
    color: colors.foreground,
  },
  stats: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: spacing.md,
  },
});
