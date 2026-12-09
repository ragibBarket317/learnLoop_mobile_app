import { StyleSheet, Text } from "react-native";

import { colors, fontSize } from "@/config/theme";

type FormMessageProps = {
  message: string | null;
  tone?: "error" | "success";
};

/** A line under a form: what went wrong, or that it worked. Renders nothing without a message. */
export function FormMessage({ message, tone = "error" }: FormMessageProps) {
  if (!message) return null;

  const color = tone === "error" ? colors.destructive : colors.success;

  return (
    <Text style={[styles.text, { color }]} accessibilityLiveRegion="polite">
      {message}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: fontSize.sm,
    fontWeight: "500",
  },
});
