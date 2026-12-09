import { Stack } from "expo-router";
import { useCallback } from "react";

import { ErrorView } from "@/components/shared/error-view";
import { LoadingView } from "@/components/shared/loading-view";
import { ScreenScrollView } from "@/components/shared/screen-scroll-view";
import { SectionTitle } from "@/components/ui/section-title";
import { useApiQuery } from "@/hooks/use-api-query";
import { getPlan } from "../../api";
import { getCurrentMilestone } from "../../lib/plan-progress";
import { AddMilestoneInput } from "./add-milestone-input";
import { ContextCard } from "./context-card";
import { MilestoneSection } from "./milestone-section";
import { PlanLogPanel } from "./plan-log-panel";
import { PlanOverview } from "./plan-overview";

type PlanDetailScreenProps = {
  planId: string;
};

export function PlanDetailScreen({ planId }: PlanDetailScreenProps) {
  const loadPlan = useCallback(() => getPlan(planId), [planId]);
  const { data: plan, error, isLoading, isRefreshing, refresh } = useApiQuery(loadPlan);

  if (isLoading) return <LoadingView />;
  if (!plan) return <ErrorView message={error ?? ""} onRetry={refresh} />;

  const current = getCurrentMilestone(plan);

  return (
    <>
      <Stack.Screen options={{ title: plan.title }} />
      <ScreenScrollView isRefreshing={isRefreshing} onRefresh={refresh}>
        <PlanOverview plan={plan} onChanged={refresh} />

        <SectionTitle title="মাইলস্টোনগুলো" />
        {plan.milestones.map((milestone, index) => (
          <MilestoneSection
            key={milestone.id}
            milestone={milestone}
            milestoneNumber={index + 1}
            isCurrent={milestone.id === current?.id}
            onChanged={refresh}
          />
        ))}
        <AddMilestoneInput planId={plan.id} onChanged={refresh} />

        <ContextCard plan={plan} onChanged={refresh} />
        <PlanLogPanel plan={plan} onChanged={refresh} />
      </ScreenScrollView>
    </>
  );
}
