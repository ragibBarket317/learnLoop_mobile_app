import type { DailyActivity } from "@/features/habits/types";
import { apiRequest } from "@/lib/api-client";

/** Lessons done per day for the last `days` days, oldest first. */
export async function getActivity(days: number) {
  const data = await apiRequest<{ activity: DailyActivity[] }>(`/api/v1/stats?days=${days}`);
  return data.activity;
}
