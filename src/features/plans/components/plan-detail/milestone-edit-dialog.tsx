import { useState } from "react";

import { Button } from "@/components/ui/button";
import { DateField } from "@/components/ui/date-field";
import { Dialog } from "@/components/ui/dialog";
import { TextAreaField } from "@/components/ui/text-area-field";
import { TextField } from "@/components/ui/text-field";
import { useAction } from "@/hooks/use-action";
import { updateMilestone } from "../../api";
import type { PlanMilestone } from "../../types";

type MilestoneEditDialogProps = {
  milestone: PlanMilestone;
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
};

export function MilestoneEditDialog({ milestone, open, onClose, onSaved }: MilestoneEditDialogProps) {
  const [title, setTitle] = useState(milestone.title);
  const [gate, setGate] = useState(milestone.gate ?? "");
  const [targetDate, setTargetDate] = useState(milestone.targetDate ?? "");
  const { run, isRunning } = useAction(onSaved);

  async function handleSave() {
    if (!title.trim()) return;
    const input = { title: title.trim(), gate: gate.trim(), targetDate: targetDate || null };
    const saved = await run(() => updateMilestone(milestone.id, input), "মাইলস্টোন সেভ হলো");
    if (saved) onClose();
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="মাইলস্টোন এডিট করো"
      description="শর্ত মানে, সামনে এগোনোর আগে যেটা অবশ্যই হতে হবে।"
    >
      <TextField label="Name" value={title} onChangeText={setTitle} />
      <TextAreaField
        label="Gate"
        value={gate}
        onChangeText={setGate}
        placeholder="কারো সাহায্য ছাড়া ERP স্কিমা আর ১০টা রিপোর্ট কোয়েরি লিখতে পারা"
      />
      <DateField label="Deadline" value={targetDate} onChange={setTargetDate} />
      <Button title="Save" loadingTitle="Saving" isLoading={isRunning} disabled={!title.trim()} onPress={handleSave} />
      <Button title="Cancel" variant="outline" onPress={onClose} />
    </Dialog>
  );
}
