import { StyleSheet, Text, View } from "react-native";

import { Chip } from "@/components/ui/chip";
import { colors, fontSize, spacing } from "@/config/theme";

type ConnectionStatusProps = {
  isConnected: boolean;
  description: string;
};

/** A line of explanation with a "Connected" / "Not connected" chip next to it. */
export function ConnectionStatus({ isConnected, description }: ConnectionStatusProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.description}>{description}</Text>
      <Chip label={isConnected ? "Connected" : "Not connected"} tone={isConnected ? "success" : "neutral"} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.sm,
  },
  description: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
