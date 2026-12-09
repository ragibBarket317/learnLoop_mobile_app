import type { ReadingMode } from "../types";

// The same paper colours as the web app's reading-modes.ts. They copy real paper and night light,
// so they are fixed and do not follow the app's light or dark theme.

type ModeStyle = {
  label: string;
  /** Background around the page. */
  surface: string;
  /**
   * Layers drawn over the white PDF page with a blend mode, in order.
   * "difference" with white turns the page negative (white paper, black text → black paper, light text).
   * "multiply" tints the white parts and keeps the text dark.
   */
  overlays: { color: string; blend: "multiply" | "difference" }[];
};

export const READING_MODES: Record<ReadingMode, ModeStyle> = {
  light: {
    label: "Light",
    surface: "#e5e5e5",
    overlays: [],
  },
  sepia: {
    label: "Sepia",
    surface: "#e9dfc8",
    overlays: [{ color: "#f4ecd8", blend: "multiply" }],
  },
  dark: {
    label: "Dark",
    surface: "#121212",
    overlays: [{ color: "#e0e0e0", blend: "difference" }],
  },
  night: {
    label: "Night",
    surface: "#0f0b08",
    overlays: [
      { color: "#e6e6e6", blend: "difference" },
      { color: "#c9a77c", blend: "multiply" },
    ],
  },
};

export const READING_MODE_ORDER: ReadingMode[] = ["light", "sepia", "dark", "night"];

export const ZOOM = { min: 1, max: 2.5, step: 0.25, default: 1 } as const;

/** Most PDFs are A4 or Letter: width ÷ height ≈ 0.7. Used until the real page size is known. */
export const DEFAULT_PAGE_ASPECT_RATIO = 0.7;

export function clampPage(page: number, totalPages: number) {
  return Math.min(Math.max(1, Math.round(page)), totalPages);
}
