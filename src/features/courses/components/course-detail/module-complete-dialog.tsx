import { useRef } from "react";
import type { HostInstance } from "react-native";

import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { AwardCard } from "@/features/awards/components/award-card";
import { ShareAwardButton } from "@/features/awards/components/share-award-button";
import { XP_REWARDS } from "@/features/habits/lib/level";
import { todayKey } from "@/lib/dates";
import type { CompletedModule } from "../../hooks/use-lesson-toggle";

type ModuleCompleteDialogProps = {
  completedModule: CompletedModule | null;
  courseTitle: string;
  onClose: () => void;
};

/** The award for a finished module, with a button to share it as an image. */
export function ModuleCompleteDialog({ completedModule, courseTitle, onClose }: ModuleCompleteDialogProps) {
  const cardRef = useRef<HostInstance>(null);

  if (!completedModule) return null;

  const { finishedOnTime } = completedModule;
  const xp = XP_REWARDS.module + (finishedOnTime ? XP_REWARDS.moduleOnTime : 0);
  const title = `${finishedOnTime ? "ডেডলাইনকে হারিয়ে দিলে! 🏆" : "মডিউল খতম! 🎉"} +${xp} XP`;
  const description = finishedOnTime
    ? `সময়মতো শেষ, তাই +${XP_REWARDS.moduleOnTime} বোনাস XP পকেটে। অ্যাওয়ার্ডটা শেয়ার করে সবাইকে দেখাও!`
    : "এই মডিউলের সব লেসন শেষ। অ্যাওয়ার্ডটা শেয়ার করে একটু ভাব নাও 😎";

  return (
    <Dialog open onClose={onClose} title={title} description={description}>
      <AwardCard
        ref={cardRef}
        type="module"
        title={completedModule.title}
        courseTitle={courseTitle}
        lessonsCount={completedModule.lessonsCount}
        earnedAt={todayKey()}
      />
      <ShareAwardButton cardRef={cardRef} variant="outline" />
      <Button title="On to the next one" onPress={onClose} />
    </Dialog>
  );
}
