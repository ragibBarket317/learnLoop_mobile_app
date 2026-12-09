import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { colors, fontSize } from "@/config/theme";
import { getCourseProgress, getNextLesson } from "../../lib/progress";
import type { Course } from "../../types";
import { CourseStatusChip } from "../course-status-chip";

type CourseListItemProps = {
  course: Course;
};

export function CourseListItem({ course }: CourseListItemProps) {
  const progress = getCourseProgress(course);
  const next = getNextLesson(course);
  const isCompleted = course.status === "completed";

  function openCourse() {
    router.push({ pathname: "/courses/[courseId]", params: { courseId: course.id } });
  }

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Open ${course.title}`} onPress={openCourse}>
      <Card>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={2}>
            {course.title}
          </Text>
          <CourseStatusChip status={course.status} />
        </View>
        {course.author ? <Text style={styles.muted}>{course.author}-এর কোর্স</Text> : null}
        <Text style={styles.muted}>
          {course.modules.length}টা মডিউল · {progress.done}/{progress.total} লেসন
        </Text>
        <View style={styles.nextRow}>
          <Text style={[styles.muted, styles.next]} numberOfLines={1}>
            {isCompleted || !next ? "সব লেসন খতম! 🎉" : `এরপর: ${next.lesson.title}`}
          </Text>
          <Text style={styles.percent}>{progress.percent}%</Text>
        </View>
        <ProgressBar percent={progress.percent} color={isCompleted ? colors.success : colors.primary} />
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: fontSize.lg,
    fontWeight: "700",
    color: colors.foreground,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  nextRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  next: {
    flex: 1,
  },
  percent: {
    fontSize: fontSize.sm,
    fontWeight: "700",
    color: colors.foreground,
  },
});
