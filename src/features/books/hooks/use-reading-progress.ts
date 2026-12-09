import { useEffect, useRef } from "react";

import { useToast } from "@/hooks/use-toast";
import { saveReadingProgress } from "../api";

const SAVE_DELAY_MS = 800;

/**
 * Saves the page shortly after the reader stops turning pages, so flipping through
 * ten pages sends one request, not ten. Celebrates finished sections and books.
 */
export function useReadingProgress(bookId: string, page: number) {
  const toast = useToast();
  const lastSavedPage = useRef<number | null>(null);

  useEffect(() => {
    if (lastSavedPage.current === page) return;

    const timer = setTimeout(async () => {
      try {
        const result = await saveReadingProgress(bookId, page);
        lastSavedPage.current = page;

        if (result.bookFinished) {
          toast.success("বই শেষ!! তুমি তো বইপোকা 🐛📚", `পুরো ${result.book.totalPages} পৃষ্ঠা পড়ে ফেলেছ। সাবাশ!`);
        } else if (result.completedSections.length > 0) {
          const lastSection = result.completedSections[result.completedSections.length - 1];
          toast.success(`সেকশন ${lastSection} খতম! ✅`, "চালিয়ে যাও, এক সেকশন করে করে।");
        }
      } catch {
        // Saving again on the next page turn is enough; no need to interrupt reading.
      }
    }, SAVE_DELAY_MS);

    return () => clearTimeout(timer);
    // toast is left out on purpose: it is a new object every render and would reset the timer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookId, page]);
}
