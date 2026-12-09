import { getUploadSignature } from "../api";
import type { PickedPdf } from "../types";

export type UploadedPdf = { publicId: string; originalName: string };

function readCloudinaryError(request: XMLHttpRequest) {
  let message = `Upload failed (${request.status}).`;
  try {
    message = JSON.parse(request.responseText).error?.message ?? message;
    if (message.includes("missing permissions")) {
      message =
        "your API key isn't allowed to upload. Give it a role with full access in Cloudinary → Settings → API Keys, then save the key again in LearnLoop Settings.";
    }
  } catch {
    // Not JSON: keep the default message.
  }
  return `Cloudinary: ${message}`;
}

/**
 * Sends a PDF straight from the phone to the user's Cloudinary (our server never holds the file),
 * reporting progress from 0 to 100. XMLHttpRequest is used because fetch can't report upload progress.
 */
export async function uploadPdf(pdf: PickedPdf, onProgress: (percent: number) => void): Promise<UploadedPdf> {
  const signature = await getUploadSignature();

  const form = new FormData();
  if (pdf.webFile) {
    form.append("file", pdf.webFile);
  } else {
    // React Native's FormData reads the file from its uri.
    form.append("file", { uri: pdf.uri, name: pdf.name, type: "application/pdf" } as unknown as Blob);
  }
  form.append("api_key", signature.apiKey);
  form.append("timestamp", String(signature.timestamp));
  form.append("public_id", signature.publicId);
  form.append("signature", signature.signature);

  await new Promise<void>((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open("POST", signature.uploadUrl);
    request.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(Math.round((event.loaded / event.total) * 100));
    };
    request.onload = () => {
      if (request.status >= 200 && request.status < 300) resolve();
      else reject(new Error(readCloudinaryError(request)));
    };
    request.onerror = () => reject(new Error("আপলোড হলো না। ইন্টারনেট দেখে আবার চেষ্টা করো।"));
    request.send(form);
  });

  return { publicId: signature.publicId, originalName: pdf.name };
}
