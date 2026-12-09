import { Pressable, StyleSheet, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors, fontSize, radius, spacing } from "@/config/theme";
import type { ToastMessage, ToastTone } from "./toast-context";

// Leaves room for the bottom tab bar.
const TAB_BAR_SPACE = 64;

const toneColors: Record<ToastTone, string> = {
  success: colors.success,
  error: colors.destructive,
  info: colors.primary,
};

type ToastViewProps = {
  message: ToastMessage;
  onClose: () => void;
};

export function ToastView({ message, onClose }: ToastViewProps) {
  const insets = useSafeAreaInsets();

  return (
    <Pressable
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      accessibilityHint="Tap to close"
      onPress={onClose}
      style={[
        styles.toast,
        { bottom: insets.bottom + TAB_BAR_SPACE, borderLeftColor: toneColors[message.tone] },
      ]}
    >
      <Text style={styles.title}>{message.title}</Text>
      {message.description ? <Text style={styles.description}>{message.description}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: "absolute",
    left: spacing.lg,
    right: spacing.lg,
    padding: spacing.md,
    gap: 2,
    borderRadius: radius.md,
    borderLeftWidth: 4,
    backgroundColor: colors.foreground,
    shadowColor: colors.shadow,
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  title: {
    fontSize: fontSize.md,
    fontWeight: "700",
    color: colors.card,
  },
  description: {
    fontSize: fontSize.sm,
    color: colors.border,
  },
});
