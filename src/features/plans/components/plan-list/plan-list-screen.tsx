import { router } from "expo-router";

import { EmptyState } from "@/components/shared/empty-state";
import { ErrorView } from "@/components/shared/error-view";
import { LoadingView } from "@/components/shared/loading-view";
import { ScreenScrollView } from "@/components/shared/screen-scroll-view";
import { Button } from "@/components/ui/button";
import { useApiQuery } from "@/hooks/use-api-query";
import { getPlans } from "../../api";
import { PlanListItem } from "./plan-list-item";

export function PlanListScreen() {
  const { data: plans, error, isLoading, isRefreshing, refresh } = useApiQuery(getPlans);

  if (isLoading) return <LoadingView />;
  if (!plans) return <ErrorView message={error ?? ""} onRetry={refresh} />;

  return (
    <ScreenScrollView isRefreshing={isRefreshing} onRefresh={refresh}>
      <Button title="New plan" onPress={() => router.push("/plans/new")} />
      {plans.length === 0 ? (
        <EmptyState
          title="কোনো প্ল্যান নেই 🗺️"
          description="উপরের New plan চেপে নিজে লেখো, অথবা Claude-এর সাথে রোডম্যাপ নিয়ে কথা বলে সেভ করতে বলো।"
        />
      ) : null}

      {plans.map((plan) => (
        <PlanListItem key={plan.id} plan={plan} />
      ))}
    </ScreenScrollView>
  );
}
