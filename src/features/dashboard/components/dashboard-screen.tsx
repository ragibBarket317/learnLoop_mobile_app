import { router } from "expo-router";

import { EmptyState } from "@/components/shared/empty-state";
import { ErrorView } from "@/components/shared/error-view";
import { LoadingView } from "@/components/shared/loading-view";
import { ScreenScrollView } from "@/components/shared/screen-scroll-view";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "@/components/ui/section-title";
import { CourseListItem } from "@/features/courses/components/course-list/course-list-item";
import { getNextLesson } from "@/features/courses/lib/progress";
import { useApiQuery } from "@/hooks/use-api-query";
import { getDashboard } from "../api";
import { getComebackState } from "../lib/get-comeback-state";
import { getModuleChallenge } from "../lib/get-module-challenge";
import { getWeeklyChallenge } from "../lib/get-weekly-challenge";
import { ComebackBanner } from "./comeback-banner";
import { DailyGoalCard } from "./daily-goal-card";
import { DashboardGreeting } from "./dashboard-greeting";
import { ModuleChallengeCard } from "./module-challenge-card";
import { NextBadgeCard } from "./next-badge-card";
import { ReadingBooks } from "./reading-books";
import { StreakCard } from "./streak-card";
import { TodayFocusCard } from "./today-focus-card";
import { UpcomingDeadlines } from "./upcoming-deadlines";
import { WeeklyChallengeCard } from "./weekly-challenge-card";

export function DashboardScreen() {
  const { data, error, isLoading, isRefreshing, refresh } = useApiQuery(getDashboard);

  if (isLoading) return <LoadingView />;
  if (!data) return <ErrorView message={error ?? ""} onRetry={refresh} />;

  const { user, activeCourses, lastFourteenDays } = data;
  // The first course with a lesson left is the one to work on today.
  const focusCourse = activeCourses.find((course) => getNextLesson(course)) ?? activeCourses[0];
  const moduleChallenge = focusCourse ? getModuleChallenge(focusCourse) : null;
  const hasLearnedBefore = user.streak.longest > 0 || lastFourteenDays.some((day) => day.lessonsDone > 0);
  const comebackState = getComebackState(lastFourteenDays, hasLearnedBefore);

  function startLesson() {
    if (focusCourse) router.push({ pathname: "/courses/[courseId]", params: { courseId: focusCourse.id } });
    else router.push("/courses");
  }

  return (
    <ScreenScrollView isRefreshing={isRefreshing} onRefresh={refresh}>
      <DashboardGreeting name={user.name} motivation={user.motivation} />
      <ComebackBanner state={comebackState} streak={user.streak.current} onStart={startLesson} />

      {focusCourse ? (
        <TodayFocusCard course={focusCourse} onLessonDone={refresh} />
      ) : (
        <>
          <EmptyState
            title="প্রথম কোর্সটা যোগ করো 🚀"
            description="কোর্সের আউটলাইন পেস্ট করো, LearnLoop সেটাকে মডিউল আর লেসনে ভাগ করে দেবে। তারপর প্রতিদিন একটা করে টিক দাও।"
          />
          <Button title="Add course" onPress={() => router.push("/courses/new")} />
        </>
      )}

      {moduleChallenge ? <ModuleChallengeCard challenge={moduleChallenge} /> : null}
      <WeeklyChallengeCard challenge={getWeeklyChallenge(lastFourteenDays)} />
      <StreakCard user={user} lastSevenDays={data.lastSevenDays} />
      <DailyGoalCard lessonsToday={data.today.lessonsDone} dailyGoal={user.dailyGoal} xp={user.xp} />
      {data.nextBadge ? <NextBadgeCard badge={data.nextBadge} /> : null}
      <UpcomingDeadlines courses={activeCourses} />

      {activeCourses.length > 0 ? <SectionTitle title="চলমান কোর্স" /> : null}
      {activeCourses.map((course) => (
        <CourseListItem key={course.id} course={course} />
      ))}

      <ReadingBooks books={data.readingBooks} pagesReadToday={data.today.pagesRead} />
    </ScreenScrollView>
  );
}
