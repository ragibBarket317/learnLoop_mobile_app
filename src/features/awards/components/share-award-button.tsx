import * as Sharing from "expo-sharing";
import { useState, type RefObject } from "react";
import { Platform, type HostInstance } from "react-native";
import { captureRef } from "react-native-view-shot";

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

type ShareAwardButtonProps = {
  /** The AwardCard to turn into an image. */
  cardRef: RefObject<HostInstance | null>;
  variant?: "primary" | "outline";
};

/**
 * Takes a picture of the award card and opens the phone's share sheet
 * (save to photos, WhatsApp, Facebook...). The web app's "Download PNG" does the same in a browser.
 */
export function ShareAwardButton({ cardRef, variant = "primary" }: ShareAwardButtonProps) {
  const toast = useToast();
  const [isPreparing, setIsPreparing] = useState(false);

  // Taking a picture of a view only works in the phone app.
  if (Platform.OS === "web") return null;

  async function handleShare() {
    if (!cardRef.current) return;
    setIsPreparing(true);

    try {
      const imageUri = await captureRef(cardRef, { format: "png", quality: 1 });
      await Sharing.shareAsync(imageUri, { mimeType: "image/png", dialogTitle: "Share your award" });
    } catch {
      toast.error("ছবি বানানো গেল না 😕 আবার চেষ্টা করো।");
    } finally {
      setIsPreparing(false);
    }
  }

  return (
    <Button
      title="Share image"
      loadingTitle="Preparing image"
      variant={variant}
      isLoading={isPreparing}
      onPress={handleShare}
    />
  );
}
