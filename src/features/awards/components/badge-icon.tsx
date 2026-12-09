import Ionicons from "@expo/vector-icons/Ionicons";
import type { ComponentProps } from "react";

import type { BadgeIcon as BadgeIconName } from "../types";

type IoniconName = ComponentProps<typeof Ionicons>["name"];

// The web app uses lucide icons; these are the closest Ionicons.
const iconNames: Record<BadgeIconName, IoniconName> = {
  sparkles: "sparkles",
  flame: "flame",
  zap: "flash",
  layers: "layers",
  graduation: "school",
  book: "book",
  timer: "timer",
  rocket: "rocket",
};

type BadgeIconProps = {
  icon: BadgeIconName;
  size?: number;
  color: string;
};

export function BadgeIcon({ icon, size = 28, color }: BadgeIconProps) {
  return <Ionicons name={iconNames[icon]} size={size} color={color} />;
}
