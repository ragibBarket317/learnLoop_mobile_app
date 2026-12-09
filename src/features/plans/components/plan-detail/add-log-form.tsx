import { useState } from "react";

import { Button } from "@/components/ui/button";
import { ChoiceChips } from "@/components/ui/choice-chips";
import { TextAreaField } from "@/components/ui/text-area-field";
import { useAction } from "@/hooks/use-action";
import { addLog } from "../../api";
import { LOG_KIND_LABELS, LOG_KINDS } from "../../lib/log-kinds";
import { PLAN_LIMITS } from "../../plan-limits";
import type { PlanLogKind } from "../../types";

const kindChoices = LOG_KINDS.map((kind) => ({ value: kind, label: LOG_KIND_LABELS[kind] }));

type AddLogFormProps = {
  planId: string;
  onChanged: () => void;
};

export function AddLogForm({ planId, onChanged }: AddLogFormProps) {
  const [kind, setKind] = useState<PlanLogKind>("decision");
  const [text, setText] = useState("");
  const { run, isRunning } = useAction(onChanged);

  async function handleAdd() {
    if (!text.trim()) return;
    const added = await run(() => addLog(planId, kind, text.trim()), "লগে লিখে রাখলাম 🧠");
    if (added) setText("");
  }

  return (
    <>
      <TextAreaField
        label="Log entry"
        value={text}
        onChangeText={setText}
        maxLength={PLAN_LIMITS.logLength}
        placeholder="পুরনো চাকরি গেছে, নতুন জায়গায় জয়েন করেছি। এখন চাকরি বদলানোই আসল লক্ষ্য, তাই আগে ব্যাকএন্ড।"
      />
      <ChoiceChips label="Entry type" choices={kindChoices} value={kind} onChange={setKind} />
      <Button title="Add to log" loadingTitle="Saving" isLoading={isRunning} disabled={!text.trim()} onPress={handleAdd} />
    </>
  );
}
