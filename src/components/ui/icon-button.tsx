import Ionicons from "@expo/vector-icons/Ionicons";
import type { ComponentProps } from "react";
import { Pressable, StyleSheet } from "react-native";

import { colors, radius } from "@/config/theme";

export type IoniconName = ComponentProps<typeof Ionicons>["name"];

type IconButtonProps = {
  icon: IoniconName;
  /** Read out by screen readers, e.g. "Delete lesson". */
  label: string;
  onPress: () => void;
  color?: string;
  disabled?: boolean;
};

/** A 44x44 tap target with just an icon. */
export function IconButton({ icon, label, onPress, color = colors.mutedForeground, disabled = false }: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      hitSlop={4}
      style={({ pressed }) => [styles.button, pressed && styles.pressed, disabled && styles.disabled]}
    >
      <Ionicons name={icon} size={22} color={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.md,
  },
  pressed: {
    backgroundColor: colors.muted,
  },
  disabled: {
    opacity: 0.4,
  },
});
