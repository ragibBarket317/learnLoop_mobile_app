import type { PlanLogKind } from "../types";

export const LOG_KIND_LABELS: Record<PlanLogKind, string> = {
  decision: "Decision",
  update: "Update",
  checkin: "Check-in",
  note: "Note",
};

export const LOG_KINDS: PlanLogKind[] = ["decision", "update", "checkin", "note"];
