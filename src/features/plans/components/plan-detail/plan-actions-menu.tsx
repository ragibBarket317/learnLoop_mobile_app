import { router } from "expo-router";

import { ActionMenu, type ActionMenuItem } from "@/components/ui/action-menu";
import { useAction } from "@/hooks/use-action";
import { confirm } from "@/lib/confirm";
import { deletePlan, updatePlan } from "../../api";
import type { Plan, PlanStatus } from "../../types";

type PlanActionsMenuProps = {
  plan: Plan;
  onChanged: () => void;
};

export function PlanActionsMenu({ plan, onChanged }: PlanActionsMenuProps) {
  const { run } = useAction(onChanged);
  const { run: runDelete } = useAction(() => router.back());

  function changeStatus(status: PlanStatus, message: string) {
    run(() => updatePlan(plan.id, { status }), message);
  }

  async function handleDelete() {
    const agreed = await confirm({
      title: `${plan.title} মুছে ফেলবে? 😱`,
      message:
        "এই প্ল্যানের সব মাইলস্টোন, কাজ আর লগ মুছে যাবে। পরে লাগতে পারে মনে হলে বরং আলমারিতে তুলে রাখো। একবার মুছলে আর ফেরত আসবে না।",
      confirmText: "Yes, delete",
    });
    if (agreed) runDelete(() => deletePlan(plan.id), "প্ল্যান মুছে গেছে 🗑️");
  }

  const items: ActionMenuItem[] = [];
  if (plan.status === "active") {
    items.push({ label: "Pause", icon: "pause-outline", onPress: () => changeStatus("paused", "প্ল্যান একটু বিশ্রামে 😴") });
  } else {
    items.push({ label: "Resume", icon: "play-outline", onPress: () => changeStatus("active", "প্ল্যান আবার চালু! 💪") });
  }
  if (plan.status !== "completed") {
    items.push({
      label: "Mark as finished",
      icon: "checkmark-circle-outline",
      onPress: () => changeStatus("completed", "প্ল্যান শেষ! তুমি তো চ্যাম্পিয়ন 🏆"),
    });
  }
  if (plan.status !== "archived") {
    items.push({
      label: "Archive",
      icon: "archive-outline",
      onPress: () => changeStatus("archived", "প্ল্যান আলমারিতে তুলে রাখলাম 🗄️"),
    });
  }
  items.push({ label: "Delete plan", icon: "trash-outline", destructive: true, onPress: handleDelete });

  return <ActionMenu label="Plan options" items={items} />;
}
