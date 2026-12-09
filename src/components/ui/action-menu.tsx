import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors, fontSize, radius, spacing } from "@/config/theme";
import { IconButton, type IoniconName } from "./icon-button";

export type ActionMenuItem = {
  label: string;
  icon: IoniconName;
  onPress: () => void;
  /** Red text, for delete. */
  destructive?: boolean;
};

type ActionMenuProps = {
  /** Read out by screen readers, e.g. "Course options". */
  label: string;
  items: ActionMenuItem[];
};

/** A "⋯" button that opens a list of actions from the bottom of the screen. */
export function ActionMenu({ label, items }: ActionMenuProps) {
  const [open, setOpen] = useState(false);
  const insets = useSafeAreaInsets();

  function choose(item: ActionMenuItem) {
    setOpen(false);
    item.onPress();
  }

  return (
    <>
      <IconButton icon="ellipsis-horizontal" label={label} onPress={() => setOpen(true)} color={colors.foreground} />
      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)} accessibilityLabel="Close menu">
          <View style={[styles.sheet, { paddingBottom: insets.bottom + spacing.md }]}>
            {items.map((item) => {
              const color = item.destructive ? colors.destructive : colors.foreground;

              return (
                <Pressable
                  key={item.label}
                  accessibilityRole="button"
                  accessibilityLabel={item.label}
                  onPress={() => choose(item)}
                  style={({ pressed }) => [styles.item, pressed && styles.pressed]}
                >
                  <Ionicons name={item.icon} size={22} color={color} />
                  <Text style={[styles.label, { color }]}>{item.label}</Text>
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: colors.backdrop,
  },
  sheet: {
    backgroundColor: colors.card,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    paddingTop: spacing.sm,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    minHeight: 52,
    paddingHorizontal: spacing.xl,
  },
  pressed: {
    backgroundColor: colors.muted,
  },
  label: {
    fontSize: fontSize.md,
    fontWeight: "600",
  },
});
