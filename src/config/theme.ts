// The same "study notebook" colors as the web app (src/app/globals.css, light theme).
export const colors = {
  background: "#f4f6fb",
  foreground: "#1b2140",
  card: "#ffffff",
  primary: "#2f44c9",
  primaryForeground: "#ffffff",
  muted: "#eceef5",
  mutedForeground: "#5d6485",
  accent: "#e6e9fa",
  border: "#dde1ec",
  highlight: "#ffe15a",
  highlightForeground: "#1b2140",
  success: "#1f9d63",
  successSoft: "#e3f5ec",
  warning: "#d98a00",
  warningSoft: "#fbf0dc",
  destructive: "#d9473b",
  destructiveSoft: "#fbe5e3",
  /** Dims the screen behind dialogs and menus. */
  backdrop: "rgba(16, 20, 43, 0.5)",
  shadow: "#000000",
  /** Activity heatmap, from no lessons (0) to many (4). Same as --heat-* in the web app. */
  heat: ["#e4e7f1", "#c5ccf3", "#8d9bea", "#4f63d8", "#2f44c9"],
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  full: 999,
};

export const fontSize = {
  sm: 13,
  md: 15,
  lg: 18,
  xl: 22,
  xxl: 28,
};
