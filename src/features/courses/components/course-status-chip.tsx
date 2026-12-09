import { Chip, type ChipTone } from "@/components/ui/chip";
import type { CourseStatus } from "../types";

const statusConfig: Record<CourseStatus, { label: string; tone: ChipTone }> = {
  draft: { label: "Draft", tone: "neutral" },
  active: { label: "Active", tone: "primary" },
  paused: { label: "Paused", tone: "neutral" },
  completed: { label: "Completed", tone: "success" },
};

type CourseStatusChipProps = {
  status: CourseStatus;
};

export function CourseStatusChip({ status }: CourseStatusChipProps) {
  const { label, tone } = statusConfig[status];

  return <Chip label={label} tone={tone} />;
}
