import * as Clipboard from "expo-clipboard";

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { todayKey } from "@/lib/dates";
import { describePlan } from "../../lib/describe-plan";
import type { Plan } from "../../types";

type CopyForChatButtonProps = {
  plan: Plan;
};

/** For chats without the LearnLoop connector: paste this at the start of a new chat. */
export function CopyForChatButton({ plan }: CopyForChatButtonProps) {
  const toast = useToast();

  async function handleCopy() {
    const text = `Here is my current plan. Continue from here.\n\n${describePlan(plan, todayKey())}`;

    try {
      await Clipboard.setStringAsync(text);
      toast.success("প্ল্যান কপি হলো 📋", "নতুন চ্যাটের শুরুতে পেস্ট করে দাও।");
    } catch {
      toast.error("কপি হলো না 😤 আবার চেষ্টা করো।");
    }
  }

  return <Button title="Copy for a new chat" variant="outline" onPress={handleCopy} />;
}
