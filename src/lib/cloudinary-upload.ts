import { apiRequest } from "@/lib/api-client";

/** A file picked with expo-document-picker. On the web build the picker also gives a real `File`. */
export type PickedFile = {
  uri: string;
  name: string;
  size?: number;
  mimeType?: string;
  webFile?: File;
};

export type UploadedFile = { publicId: string; originalName: string };

type UploadSignature = {
  uploadUrl: string;
  cloudName: string;
  apiKey: string;
  publicId: string;
  timestamp: number;
  signature: string;
};

/** Cloudinary's free plan refuses image uploads (PDFs count as images) above 10 MB. */
export const FREE_PLAN_LIMIT_BYTES = 10 * 1024 * 1024;

// The books route signs any file into the user's folder, and older servers only have this one.
function getUploadSignature() {
  return apiRequest<UploadSignature>("/api/v1/books/upload-signature", { method: "POST" });
}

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
 * Sends a file straight from the phone to the user's Cloudinary (our server never holds the file),
 * reporting progress from 0 to 100. XMLHttpRequest is used because fetch can't report upload progress.
 */
export async function uploadToCloudinary(
  file: PickedFile,
  onProgress: (percent: number) => void,
): Promise<UploadedFile> {
  const signature = await getUploadSignature();

  const form = new FormData();
  if (file.webFile) {
    form.append("file", file.webFile);
  } else {
    // React Native's FormData reads the file from its uri.
    const type = file.mimeType ?? "application/octet-stream";
    form.append("file", { uri: file.uri, name: file.name, type } as unknown as Blob);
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

  return { publicId: signature.publicId, originalName: file.name };
}

export function formatBytes(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
