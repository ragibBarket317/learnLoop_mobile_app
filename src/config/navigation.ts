import type Ionicons from "@expo/vector-icons/Ionicons";
import type { Href } from "expo-router";
import type { ComponentProps } from "react";

type IoniconName = ComponentProps<typeof Ionicons>["name"];

export type MoreMenuItem = {
  title: string;
  href: Href;
  icon: IoniconName;
};

// The bottom tabs (Home, Courses, Books, Plans, More) live in src/app/(app)/(tabs)/_layout.tsx.
// These are the screens the "More" tab opens, like the web app's "More" menu.
export const moreMenuItems: MoreMenuItem[] = [
  { title: "Stats", href: "/stats", icon: "bar-chart-outline" },
  { title: "Awards", href: "/awards", icon: "trophy-outline" },
  { title: "Notifications", href: "/notifications", icon: "notifications-outline" },
  { title: "Reminders", href: "/reminders", icon: "alarm-outline" },
  { title: "Settings", href: "/settings", icon: "settings-outline" },
];
