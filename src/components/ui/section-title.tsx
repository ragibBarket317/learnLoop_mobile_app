import { StyleSheet, Text } from "react-native";

import { colors, fontSize } from "@/config/theme";

type SectionTitleProps = {
  title: string;
};

export function SectionTitle({ title }: SectionTitleProps) {
  return (
    <Text style={styles.title} accessibilityRole="header">
      {title}
    </Text>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: fontSize.lg,
    fontWeight: "700",
    color: colors.foreground,
  },
});
