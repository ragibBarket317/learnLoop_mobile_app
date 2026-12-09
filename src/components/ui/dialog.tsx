import type { ReactNode } from "react";
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text } from "react-native";

import { colors, fontSize, radius, spacing } from "@/config/theme";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
};

/** A card in the middle of the screen, over a dark backdrop. Tap outside or press back to close. */
export function Dialog({ open, onClose, title, description, children }: DialogProps) {
  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={onClose}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="Close dialog">
          {/* Stops taps inside the card from closing the dialog. */}
          <Pressable style={styles.card} onPress={() => {}}>
            <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
              <Text style={styles.title} accessibilityRole="header">
                {title}
              </Text>
              {description ? <Text style={styles.description}>{description}</Text> : null}
              {children}
            </ScrollView>
          </Pressable>
        </Pressable>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  backdrop: {
    flex: 1,
    justifyContent: "center",
    padding: spacing.lg,
    backgroundColor: colors.backdrop,
  },
  card: {
    maxHeight: "90%",
    borderRadius: radius.lg,
    backgroundColor: colors.card,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  title: {
    fontSize: fontSize.lg,
    fontWeight: "800",
    color: colors.foreground,
  },
  description: {
    fontSize: fontSize.md,
    color: colors.mutedForeground,
  },
});
