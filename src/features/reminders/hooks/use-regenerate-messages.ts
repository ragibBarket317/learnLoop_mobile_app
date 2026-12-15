import { useState } from "react";

import { useToast } from "@/hooks/use-toast";
import { regenerateMessages } from "../lib/regenerate-messages";

/** "Write new messages" for any screen: shows whether Groq wrote them or why it didn't. */
export function useRegenerateMessages() {
  const toast = useToast();
  const [isWriting, setIsWriting] = useState(false);

  async function writeNewMessages() {
    setIsWriting(true);
    try {
      const result = await regenerateMessages();
      if (result.usedGroq) {
        toast.success("Groq নতুন ৭ দিনের মেসেজ লিখে দিয়েছে ✨");
      } else {
        toast.info("Groq কাজ করেনি, তাই আগে থেকে লেখা মেসেজ বসানো হলো।", result.error);
      }
    } catch (error) {
      toast.error(error);
    } finally {
      setIsWriting(false);
    }
  }

  return { writeNewMessages, isWriting };
}
