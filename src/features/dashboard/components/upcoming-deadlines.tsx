import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, fontSize, spacing } from "@/config/theme";
import { DeadlineChip } from "@/features/courses/components/deadline-chip";
import { getDeadlineState, getModuleProgress } from "@/features/courses/lib/progress";
import type { Course } from "@/features/courses/types";

const MAX_ITEMS = 3;

type UpcomingDeadlinesProps = {
  courses: Course[];
};

/** The modules that are overdue or due soon, the closest first. */
function getDeadlineItems(courses: Course[]) {
  return courses
    .flatMap((course) =>
      course.modules.map((courseModule) => ({ course, courseModule, state: getDeadlineState(courseModule) })),
    )
    .filter((item) => item.state === "overdue" || item.state === "due_soon")
    .sort((a, b) => (a.courseModule.targetDate ?? "").localeCompare(b.courseModule.targetDate ?? ""))
    .slice(0, MAX_ITEMS);
}

export function UpcomingDeadlines({ courses }: UpcomingDeadlinesProps) {
  const items = getDeadlineItems(courses);

  return (
    <Card>
      <Text style={styles.label}>ডেডলাইন ⏳</Text>
      {items.length === 0 ? <Text style={styles.muted}>এই সপ্তাহে কোনো ডেডলাইন নেই। আরাম! 😌</Text> : null}

      {items.map(({ course, courseModule, state }) => {
        const { done, total } = getModuleProgress(courseModule);
        return (
          <Pressable
            key={courseModule.id}
            accessibilityRole="button"
            accessibilityLabel={`Open ${course.title}`}
            onPress={() => router.push({ pathname: "/courses/[courseId]", params: { courseId: course.id } })}
            style={styles.item}
          >
            <Text style={styles.title} numberOfLines={1}>
              {courseModule.title}
            </Text>
            <View style={styles.row}>
              <DeadlineChip state={state} targetDate={courseModule.targetDate} />
              <Text style={styles.muted}>আর {total - done}টা লেসন বাকি</Text>
            </View>
          </Pressable>
        );
      })}
    </Card>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: fontSize.sm,
    fontWeight: "700",
    color: colors.mutedForeground,
  },
  item: {
    gap: spacing.xs,
    paddingVertical: spacing.xs,
    minHeight: 44,
  },
  title: {
    fontSize: fontSize.md,
    fontWeight: "600",
    color: colors.foreground,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
