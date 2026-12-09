import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";

import { colors, fontSize, radius, spacing } from "@/config/theme";

type ButtonVariant = "primary" | "outline" | "destructive";

type ButtonProps = {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  /** Shows a spinner and this text while saving, e.g. "Saving". */
  loadingTitle?: string;
  isLoading?: boolean;
};

export function Button({
  title,
  onPress,
  variant = "primary",
  disabled = false,
  loadingTitle,
  isLoading = false,
}: ButtonProps) {
  const isDisabled = disabled || isLoading;
  const textColor = variant === "outline" ? colors.foreground : colors.primaryForeground;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: isDisabled }}
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && styles.pressed,
        isDisabled && styles.disabled,
      ]}
    >
      {isLoading && <ActivityIndicator size="small" color={textColor} />}
      <Text style={[styles.text, { color: textColor }]}>
        {isLoading && loadingTitle ? loadingTitle : title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
  },
  primary: {
    backgroundColor: colors.primary,
  },
  outline: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  destructive: {
    backgroundColor: colors.destructive,
  },
  pressed: {
    opacity: 0.8,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    fontSize: fontSize.md,
    fontWeight: "600",
  },
});
