import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { colors, fontSize, radius, spacing } from "@/config/theme";
import { ModuleCompleteDialog } from "@/features/courses/components/course-detail/module-complete-dialog";
import { useLessonToggle } from "@/features/courses/hooks/use-lesson-toggle";
import type { Course } from "@/features/courses/types";
import { getFocusLessons } from "../lib/get-focus-lessons";

// Today's lesson plus the next two, so the user sees what is coming.
const LESSONS_SHOWN = 3;

type TodayFocusCardProps = {
  course: Course;
  onLessonDone: () => void;
};

export function TodayFocusCard({ course, onLessonDone }: TodayFocusCardProps) {
  const { toggleLesson, savingLessonId, completedModule, closeCompletedModule } = useLessonToggle(onLessonDone);
  const [currentLesson, ...upNext] = getFocusLessons(course, LESSONS_SHOWN);

  function openCourse() {
    router.push({ pathname: "/courses/[courseId]", params: { courseId: course.id } });
  }

  const awardDialog = (
    <ModuleCompleteDialog completedModule={completedModule} courseTitle={course.title} onClose={closeCompletedModule} />
  );

  // The last lesson may have just been finished: keep its award on screen.
  if (!currentLesson) return awardDialog;

  return (
    <Card style={styles.card}>
      <Text style={styles.label}>আজকের লেসন</Text>
      <Text style={styles.lessonTitle}>{currentLesson.title}</Text>
      <Text style={styles.muted}>
        {course.title} · Module {currentLesson.moduleNumber}: {currentLesson.moduleTitle}
      </Text>

      {upNext.length > 0 ? (
        <View style={styles.upNext}>
          <Text style={styles.upNextLabel}>এরপর আসছে</Text>
          {upNext.map((lesson) => (
            <Text key={lesson.id} style={styles.muted} numberOfLines={1}>
              ○ {lesson.title}
            </Text>
          ))}
        </View>
      ) : null}

      <View style={styles.actions}>
        <Button
          title="Mark done"
          loadingTitle="Saving"
          isLoading={savingLessonId === currentLesson.id}
          onPress={() => toggleLesson({ id: currentLesson.id, title: currentLesson.title, status: "not_started" })}
        />
        <Button title="Open course" variant="outline" onPress={openCourse} />
      </View>
      {awardDialog}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    borderColor: colors.highlight,
    borderWidth: 2,
  },
  label: {
    alignSelf: "flex-start",
    fontSize: fontSize.sm,
    fontWeight: "700",
    color: colors.highlightForeground,
    backgroundColor: colors.highlight,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
    overflow: "hidden",
  },
  lessonTitle: {
    fontSize: fontSize.lg,
    fontWeight: "700",
    color: colors.foreground,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  upNext: {
    gap: 2,
    marginTop: spacing.xs,
  },
  upNextLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.mutedForeground,
  },
  actions: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
});
