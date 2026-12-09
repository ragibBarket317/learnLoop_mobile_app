import { apiRequest } from "@/lib/api-client";
import type { Award, Badge } from "./types";

export function getAwards() {
  return apiRequest<{ badges: Badge[]; awards: Award[] }>("/api/v1/awards");
}
