// Copied from the web app's features/dashboard/lib/get-focus-lessons.ts. Keep both in sync.
import type { Course } from "@/features/courses/types";
import type { FocusLesson } from "../types";

export function getFocusLessons(course: Course, count: number): FocusLesson[] {
  const lessons: FocusLesson[] = [];

  course.modules.forEach((courseModule, index) => {
    courseModule.lessons
      .filter((lesson) => lesson.status !== "done")
      .forEach((lesson) => {
        lessons.push({
          id: lesson.id,
          title: lesson.title,
          moduleTitle: courseModule.title,
          moduleNumber: index + 1,
        });
      });
  });

  return lessons.slice(0, count);
}
