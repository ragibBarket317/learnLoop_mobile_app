import { useState } from "react";

import { uploadPdf } from "../lib/upload-pdf";
import type { PickedPdf } from "../types";

export function usePdfUpload() {
  // null while nothing is uploading, else 0–100.
  const [progress, setProgress] = useState<number | null>(null);

  async function upload(pdf: PickedPdf) {
    setProgress(0);
    try {
      return await uploadPdf(pdf, setProgress);
    } finally {
      setProgress(null);
    }
  }

  return { upload, progress };
}
