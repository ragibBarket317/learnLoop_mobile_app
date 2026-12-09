import { Chip } from "@/components/ui/chip";
import { formatDateInEnglish } from "@/lib/dates";

type PredictedDateChipProps = {
  date: string;
};

/** A module date guessed from the user's pace. It moves as they speed up or slow down. */
export function PredictedDateChip({ date }: PredictedDateChipProps) {
  return <Chip label={`Expected ${formatDateInEnglish(date)}`} tone="primary" />;
}
