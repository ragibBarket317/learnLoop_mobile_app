import { Chip } from "@/components/ui/chip";
import { formatDateInEnglish, todayKey } from "@/lib/dates";
import { getMilestoneTiming } from "../lib/plan-progress";
import type { PlanMilestone } from "../types";

type MilestoneTimingChipProps = {
  milestone: PlanMilestone;
};

export function MilestoneTimingChip({ milestone }: MilestoneTimingChipProps) {
  const timing = getMilestoneTiming(milestone, todayKey());

  if (timing === "done") return <Chip label="Done" tone="success" />;
  if (!milestone.targetDate) return <Chip label="No date" />;

  const dueLabel = `Due ${formatDateInEnglish(milestone.targetDate)}`;

  if (timing === "overdue") return <Chip label={`Overdue · ${dueLabel}`} tone="danger" />;
  if (timing === "due_soon") return <Chip label={dueLabel} tone="warning" />;
  return <Chip label={dueLabel} />;
}
