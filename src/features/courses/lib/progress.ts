// Copied from the web app's features/courses/lib/progress.ts. Keep both in sync.
import { daysUntil } from "@/lib/dates";
import { getPercent } from "@/lib/percent";
import type { Course, CourseModule, DeadlineState, NextLesson } from "../types";

const DUE_SOON_DAYS = 3;

export function getModuleProgress(courseModule: CourseModule) {
  const total = courseModule.lessons.length;
  const done = courseModule.lessons.filter((lesson) => lesson.status === "done").length;

  return { done, total, percent: getPercent(done, total) };
}

export function getCourseProgress(course: Course) {
  const lessons = course.modules.flatMap((courseModule) => courseModule.lessons);
  const total = lessons.length;
  const done = lessons.filter((lesson) => lesson.status === "done").length;

  return { done, total, remaining: total - done, percent: getPercent(done, total) };
}

export function isModuleComplete(courseModule: CourseModule) {
  return courseModule.lessons.every((lesson) => lesson.status === "done");
}

/** The first lesson that isn't done, going through the modules in order. */
export function getNextLesson(course: Course): NextLesson | null {
  for (const [index, courseModule] of course.modules.entries()) {
    const lesson = courseModule.lessons.find((item) => item.status !== "done");

    if (lesson) {
      return { lesson, courseModule, moduleNumber: index + 1 };
    }
  }

  return null;
}

export function getDeadlineState(courseModule: CourseModule): DeadlineState {
  if (isModuleComplete(courseModule)) return "done";
  if (!courseModule.targetDate) return "none";

  const days = daysUntil(courseModule.targetDate);

  if (days < 0) return "overdue";
  if (days <= DUE_SOON_DAYS) return "due_soon";
  return "on_track";
}
