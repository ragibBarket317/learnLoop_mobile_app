import type { ReactNode } from "react";
import { RefreshControl, ScrollView, StyleSheet } from "react-native";

import { colors, spacing } from "@/config/theme";

type ScreenScrollViewProps = {
  children: ReactNode;
  /** Pass both to turn on pull-to-refresh. */
  isRefreshing?: boolean;
  onRefresh?: () => void;
};

/** The scrolling page every screen uses: paper background, padding and pull-to-refresh. */
export function ScreenScrollView({ children, isRefreshing = false, onRefresh }: ScreenScrollViewProps) {
  const refreshControl = onRefresh ? (
    <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} tintColor={colors.primary} />
  ) : undefined;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      refreshControl={refreshControl}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.lg,
    paddingBottom: spacing.xl * 2,
  },
});
