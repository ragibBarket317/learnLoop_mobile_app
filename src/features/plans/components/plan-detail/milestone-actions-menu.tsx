import { useState } from "react";

import { ActionMenu } from "@/components/ui/action-menu";
import { useAction } from "@/hooks/use-action";
import { confirm } from "@/lib/confirm";
import { deleteMilestone, updateMilestone } from "../../api";
import type { PlanMilestone } from "../../types";
import { MilestoneEditDialog } from "./milestone-edit-dialog";

type MilestoneActionsMenuProps = {
  milestone: PlanMilestone;
  onChanged: () => void;
};

export function MilestoneActionsMenu({ milestone, onChanged }: MilestoneActionsMenuProps) {
  const [isEditing, setIsEditing] = useState(false);
  const { run } = useAction(onChanged);
  const isDone = Boolean(milestone.completedAt);

  function toggleDone() {
    const message = isDone ? "মাইলস্টোন আবার খোলা হলো" : "মাইলস্টোন খতম! 🚩";
    run(() => updateMilestone(milestone.id, { done: !isDone }), message);
  }

  async function handleDelete() {
    const agreed = await confirm({
      title: `${milestone.title} মুছে ফেলবে?`,
      message: "এই মাইলস্টোন আর এর সব কাজ মুছে যাবে।",
      confirmText: "Yes, delete",
    });
    if (agreed) run(() => deleteMilestone(milestone.id), "মাইলস্টোন মুছে গেছে 🗑️");
  }

  return (
    <>
      <ActionMenu
        label="Milestone options"
        items={[
          { label: "Edit name, gate and date", icon: "create-outline", onPress: () => setIsEditing(true) },
          {
            label: isDone ? "Reopen" : "Mark as done",
            icon: isDone ? "refresh-outline" : "checkmark-circle-outline",
            onPress: toggleDone,
          },
          { label: "Delete", icon: "trash-outline", destructive: true, onPress: handleDelete },
        ]}
      />
      {isEditing ? (
        <MilestoneEditDialog milestone={milestone} open onClose={() => setIsEditing(false)} onSaved={onChanged} />
      ) : null}
    </>
  );
}
