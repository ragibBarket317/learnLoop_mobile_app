import { Stack } from "expo-router";
import { useCallback, useState } from "react";

import { ErrorView } from "@/components/shared/error-view";
import { LoadingView } from "@/components/shared/loading-view";
import { ScreenScrollView } from "@/components/shared/screen-scroll-view";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useApiQuery } from "@/hooks/use-api-query";
import { todayKey } from "@/lib/dates";
import { getCourse } from "../../api";
import { useLessonToggle } from "../../hooks/use-lesson-toggle";
import { getLearningPace, predictFinishDates } from "../../lib/predict-finish";
import { getNextLesson } from "../../lib/progress";
import { OutlineEditor } from "../outline-editor/outline-editor";
import { CourseOverview } from "./course-overview";
import { ModuleCompleteDialog } from "./module-complete-dialog";
import { ModuleListHeader } from "./module-list-header";
import { ModuleSection } from "./module-section";

type CourseDetailScreenProps = {
  courseId: string;
};

export function CourseDetailScreen({ courseId }: CourseDetailScreenProps) {
  const { user } = useAuth();
  const loadCourse = useCallback(() => getCourse(courseId), [courseId]);
  const { data: course, error, isLoading, isRefreshing, refresh } = useApiQuery(loadCourse);
  const { toggleLesson, savingLessonId, completedModule, closeCompletedModule } = useLessonToggle(refresh);
  const [isEditing, setIsEditing] = useState(false);

  if (isLoading) return <LoadingView />;
  if (!course) return <ErrorView message={error ?? ""} onRetry={refresh} />;

  const today = todayKey();
  const pace = getLearningPace(course, today, user?.dailyGoal ?? 1);
  const prediction = predictFinishDates(course, pace.lessonsPerDay, today);
  // The module holding the next lesson is the one being worked on.
  const currentModuleId = getNextLesson(course)?.courseModule.id;

  return (
    <>
      <Stack.Screen options={{ title: course.title }} />
      <ScreenScrollView isRefreshing={isRefreshing} onRefresh={refresh}>
        <CourseOverview course={course} pace={pace} predictedDate={prediction.courseDate} onChanged={refresh} />
        <ModuleListHeader isEditing={isEditing} onToggleEditing={() => setIsEditing(!isEditing)} />

        {isEditing ? (
          <OutlineEditor course={course} onChanged={refresh} />
        ) : (
          course.modules.map((courseModule, index) => (
            <ModuleSection
              key={courseModule.id}
              courseModule={courseModule}
              moduleNumber={index + 1}
              isCurrent={courseModule.id === currentModuleId}
              predictedDate={prediction.moduleDates[courseModule.id]}
              savingLessonId={savingLessonId}
              onToggleLesson={toggleLesson}
              onChanged={refresh}
            />
          ))
        )}
      </ScreenScrollView>
      <ModuleCompleteDialog
        completedModule={completedModule}
        courseTitle={course.title}
        onClose={closeCompletedModule}
      />
    </>
  );
}
