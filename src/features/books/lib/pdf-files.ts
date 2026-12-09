/** Cloudinary's free plan refuses image uploads (PDFs count as images) above 10 MB. */
export const FREE_PLAN_LIMIT_BYTES = 10 * 1024 * 1024;

export function formatBytes(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** "my_book-part-1.pdf" → "my book part 1", used as the title until the user types one. */
export function titleFromFileName(fileName: string) {
  return fileName.replace(/\.pdf$/i, "").replace(/[_-]+/g, " ").trim();
}
