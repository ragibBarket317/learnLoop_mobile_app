import Ionicons from "@expo/vector-icons/Ionicons";
import type { ComponentProps } from "react";
import type { ColorValue } from "react-native";

import { colors } from "@/config/theme";

type IoniconName = ComponentProps<typeof Ionicons>["name"];

type TabIconProps = {
  name: IoniconName;
  color: ColorValue;
  size: number;
};

/**
 * The tab bar types its color loosely (it could be null or a number),
 * while the icon wants a string. Our tab tints are always strings.
 */
export function TabIcon({ name, color, size }: TabIconProps) {
  const iconColor = typeof color === "string" ? color : colors.mutedForeground;

  return <Ionicons name={name} size={size} color={iconColor} />;
}
