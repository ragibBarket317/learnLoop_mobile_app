import { apiRequest } from "@/lib/api-client";
import type { DashboardData } from "./types";

export function getDashboard() {
  return apiRequest<DashboardData>("/api/v1/dashboard");
}
