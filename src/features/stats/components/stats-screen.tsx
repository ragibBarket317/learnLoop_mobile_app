import { useCallback } from "react";

import { ErrorView } from "@/components/shared/error-view";
import { LoadingView } from "@/components/shared/loading-view";
import { ScreenScrollView } from "@/components/shared/screen-scroll-view";
import { SectionTitle } from "@/components/ui/section-title";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useApiQuery } from "@/hooks/use-api-query";
import { getActivity } from "../api";
import { buildWeeklyTotals } from "../lib/build-weekly-totals";
import { ActivityHeatmap } from "./activity-heatmap";
import { BarChart } from "./bar-chart";
import { StatsSummary } from "./stats-summary";

// About 6 months, the same as the web app.
const ACTIVITY_DAYS = 182;
const WEEKS_IN_CHART = 8;

export function StatsScreen() {
  const { user } = useAuth();
  const loadActivity = useCallback(() => getActivity(ACTIVITY_DAYS), []);
  const { data: activity, error, isLoading, isRefreshing, refresh } = useApiQuery(loadActivity);

  if (isLoading) return <LoadingView />;
  if (!activity || !user) return <ErrorView message={error ?? ""} onRetry={refresh} />;

  const weeklyTotals = buildWeeklyTotals(activity, WEEKS_IN_CHART);

  return (
    <ScreenScrollView isRefreshing={isRefreshing} onRefresh={refresh}>
      <SectionTitle title="শেখার হিসাব-নিকাশ 📊" />
      <StatsSummary activity={activity} longestStreak={user.streak.longest} xp={user.xp} />
      <ActivityHeatmap activity={activity} />
      <BarChart
        title="সপ্তাহে কয়টা লেসন"
        unit="lessons"
        bars={weeklyTotals.map((week) => ({ label: week.week, value: week.lessons }))}
      />
      <BarChart
        title="মোট লেসন, সপ্তাহে সপ্তাহে জমছে"
        unit="lessons in total"
        bars={weeklyTotals.map((week) => ({ label: week.week, value: week.totalLessons }))}
      />
    </ScreenScrollView>
  );
}
