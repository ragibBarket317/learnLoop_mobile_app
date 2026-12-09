import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { IconButton } from "@/components/ui/icon-button";
import { colors, fontSize, radius, spacing } from "@/config/theme";

type PageNavBarProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

/** Previous / page number box / next, fixed at the bottom of the reader. */
export function PageNavBar({ page, totalPages, onPageChange }: PageNavBarProps) {
  const insets = useSafeAreaInsets();
  // What the user is typing; null means "show the current page".
  const [typedPage, setTypedPage] = useState<string | null>(null);

  function goToTypedPage() {
    const value = Number(typedPage);
    if (typedPage && Number.isFinite(value)) onPageChange(value);
    setTypedPage(null);
  }

  return (
    <View style={[styles.bar, { paddingBottom: insets.bottom + spacing.xs }]}>
      <IconButton icon="chevron-back" label="Previous page" disabled={page <= 1} onPress={() => onPageChange(page - 1)} />
      <View style={styles.center}>
        <TextInput
          accessibilityLabel="Page number"
          value={typedPage ?? String(page)}
          onChangeText={setTypedPage}
          onSubmitEditing={goToTypedPage}
          onBlur={goToTypedPage}
          keyboardType="number-pad"
          returnKeyType="go"
          selectTextOnFocus
          style={styles.input}
        />
        <Text style={styles.total}>/ {totalPages}</Text>
      </View>
      <IconButton
        icon="chevron-forward"
        label="Next page"
        disabled={page >= totalPages}
        onPress={() => onPageChange(page + 1)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  center: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  input: {
    minWidth: 56,
    minHeight: 40,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    textAlign: "center",
    fontSize: fontSize.md,
    color: colors.foreground,
  },
  total: {
    fontSize: fontSize.md,
    color: colors.mutedForeground,
  },
});
