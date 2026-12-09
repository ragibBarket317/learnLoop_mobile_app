import { Chip } from "@/components/ui/chip";
import { daysUntil, formatDateInEnglish } from "@/lib/dates";
import type { DeadlineState } from "../types";

type DeadlineChipProps = {
  state: DeadlineState;
  targetDate?: string;
};

export function DeadlineChip({ state, targetDate }: DeadlineChipProps) {
  if (state === "done") {
    return <Chip label="Completed" tone="success" />;
  }

  if (!targetDate || state === "none") {
    return <Chip label="No deadline" />;
  }

  if (state === "overdue") {
    return <Chip label={`Overdue by ${Math.abs(daysUntil(targetDate))} days`} tone="danger" />;
  }

  if (state === "due_soon") {
    return <Chip label={`Due ${formatDateInEnglish(targetDate)}`} tone="warning" />;
  }

  return <Chip label={`Due ${formatDateInEnglish(targetDate)}`} />;
}
