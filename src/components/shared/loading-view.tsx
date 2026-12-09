import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import { colors, fontSize, spacing } from "@/config/theme";

export function LoadingView() {
  return (
    <View style={styles.wrapper}>
      <ActivityIndicator size="large" color={colors.primary} />
      <Text style={styles.text}>লোড হচ্ছে, একটু দাঁড়াও...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.md,
    backgroundColor: colors.background,
  },
  text: {
    fontSize: fontSize.md,
    color: colors.mutedForeground,
  },
});
