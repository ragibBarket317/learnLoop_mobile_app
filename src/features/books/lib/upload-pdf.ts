import { uploadToCloudinary, type UploadedFile } from "@/lib/cloudinary-upload";
import type { PickedPdf } from "../types";

export type UploadedPdf = UploadedFile;

export function uploadPdf(pdf: PickedPdf, onProgress: (percent: number) => void): Promise<UploadedPdf> {
  return uploadToCloudinary({ ...pdf, mimeType: "application/pdf" }, onProgress);
}
