import { Chip, type ChipTone } from "@/components/ui/chip";
import type { BookStatus } from "../types";

const statusConfig: Record<BookStatus, { label: string; tone: ChipTone }> = {
  reading: { label: "Reading", tone: "primary" },
  paused: { label: "Paused", tone: "neutral" },
  finished: { label: "Finished", tone: "success" },
};

type BookStatusChipProps = {
  status: BookStatus;
};

export function BookStatusChip({ status }: BookStatusChipProps) {
  const { label, tone } = statusConfig[status];

  return <Chip label={label} tone={tone} />;
}
