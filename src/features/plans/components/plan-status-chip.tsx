import { Chip, type ChipTone } from "@/components/ui/chip";
import type { PlanStatus } from "../types";

const statusConfig: Record<PlanStatus, { label: string; tone: ChipTone }> = {
  active: { label: "Active", tone: "primary" },
  paused: { label: "Paused", tone: "neutral" },
  completed: { label: "Completed", tone: "success" },
  archived: { label: "Archived", tone: "neutral" },
};

type PlanStatusChipProps = {
  status: PlanStatus;
};

export function PlanStatusChip({ status }: PlanStatusChipProps) {
  const { label, tone } = statusConfig[status];

  return <Chip label={label} tone={tone} />;
}
