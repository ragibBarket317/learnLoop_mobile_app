import { useLocalSearchParams } from "expo-router";

import { PlanDetailScreen } from "@/features/plans/components/plan-detail/plan-detail-screen";

export default function PlanDetailPage() {
  const { planId } = useLocalSearchParams<{ planId: string }>();

  return <PlanDetailScreen planId={planId} />;
}
