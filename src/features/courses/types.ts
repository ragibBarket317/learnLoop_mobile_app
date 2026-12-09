// Same shapes as the web app's features/courses/types.ts.

export type LessonStatus = "not_started" | "in_progress" | "done";

/** A "draft" course is saved but not started: it stays off the dashboard and out of reminders. */
export type CourseStatus = "draft" | "active" | "paused" | "completed";

export type Lesson = {
  id: string;
  title: string;
  status: LessonStatus;
  completedAt?: string;
  notes?: string;
};

export type CourseModule = {
  id: string;
  title: string;
  targetDate?: string;
  lessons: Lesson[];
};

export type Course = {
  id: string;
  title: string;
  author?: string;
  sourceUrl?: string;
  status: CourseStatus;
  startDate: string;
  targetEndDate?: string;
  modules: CourseModule[];
};

export type DeadlineState = "done" | "overdue" | "due_soon" | "on_track" | "none";

export type NextLesson = {
  lesson: Lesson;
  courseModule: CourseModule;
  moduleNumber: number;
};

export type CompleteLessonResult = {
  xpEarned: number;
  streak: number;
  dailyGoalReached: boolean;
  completedModule: { id: string; title: string; lessonsCount: number; finishedOnTime: boolean } | null;
  courseCompleted: boolean;
  newBadges: string[];
};

/** POST /api/v1/courses: a whole course with its modules and lessons. */
export type ImportCourseInput = {
  title: string;
  sourceUrl?: string;
  startDate?: string;
  targetEndDate?: string;
  /** Saved but not started: stays off the dashboard and out of reminders. */
  asDraft?: boolean;
  modules: { title: string; lessons: string[] }[];
};

export type UpdateCourseInput = {
  title?: string;
  status?: CourseStatus;
  /** null removes the target date. */
  targetEndDate?: string | null;
};
