import { StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { colors, fontSize, spacing } from "@/config/theme";

type ErrorViewProps = {
  message: string;
  onRetry: () => void;
};

export function ErrorView({ message, onRetry }: ErrorViewProps) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.emoji}>😵</Text>
      <Text style={styles.message}>{message}</Text>
      <Button title="Try again" onPress={onRetry} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.lg,
    padding: spacing.xl,
    backgroundColor: colors.background,
  },
  emoji: {
    fontSize: 40,
  },
  message: {
    fontSize: fontSize.md,
    color: colors.foreground,
    textAlign: "center",
  },
});
