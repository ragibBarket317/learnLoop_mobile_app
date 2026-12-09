import type { NextBadge } from "@/features/awards/types";
import type { Book } from "@/features/books/types";
import type { Course } from "@/features/courses/types";
import type { DailyActivity } from "@/features/habits/types";
import type { User } from "@/features/user/types";

/** What GET /api/v1/dashboard returns: everything the home screen needs in one request. */
export type DashboardData = {
  user: User;
  today: DailyActivity;
  lastSevenDays: DailyActivity[];
  lastFourteenDays: DailyActivity[];
  activeCourses: Course[];
  readingBooks: Book[];
  nextBadge: NextBadge | null;
};

export type FocusLesson = {
  id: string;
  title: string;
  moduleTitle: string;
  moduleNumber: number;
};

/** Shown on the dashboard when the user hasn't learned today after missing days. */
export type ComebackState =
  | { kind: "never_miss_twice" }
  | { kind: "welcome_back"; missedDays: number }
  | null;

type ModuleChallengeBase = {
  courseId: string;
  courseTitle: string;
  moduleNumber: number;
  moduleTitle: string;
  lessonsDone: number;
  lessonsTotal: number;
  lessonsLeft: number;
};

export type ModuleChallenge = ModuleChallengeBase &
  (
    | { state: "no_deadline" }
    | { state: "overdue"; daysLeft: number }
    | { state: "racing"; daysLeft: number; lessonsPerDay: number }
  );

export type WeeklyChallenge = {
  thisWeek: number;
  lastWeek: number;
  /** Lessons needed in the last 7 days to beat the 7 before. */
  target: number;
  beaten: boolean;
};
