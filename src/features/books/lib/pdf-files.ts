export { FREE_PLAN_LIMIT_BYTES, formatBytes } from "@/lib/cloudinary-upload";

/** "my_book-part-1.pdf" → "my book part 1", used as the title until the user types one. */
export function titleFromFileName(fileName: string) {
  return fileName.replace(/\.pdf$/i, "").replace(/[_-]+/g, " ").trim();
}
