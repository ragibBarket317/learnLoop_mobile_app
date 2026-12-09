import { StyleSheet, Text, View } from "react-native";

import { colors, fontSize } from "@/config/theme";
import { getBanglaGreeting } from "../lib/get-bangla-greeting";

type DashboardGreetingProps = {
  name: string;
  motivation: string;
};

export function DashboardGreeting({ name, motivation }: DashboardGreetingProps) {
  const firstName = name.split(" ")[0];

  return (
    <View>
      <Text style={styles.greeting} accessibilityRole="header">
        {getBanglaGreeting(new Date())}, {firstName}!
      </Text>
      {motivation ? <Text style={styles.motivation}>“{motivation}”</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  greeting: {
    fontSize: fontSize.xl,
    fontWeight: "800",
    color: colors.foreground,
  },
  motivation: {
    marginTop: 4,
    fontSize: fontSize.md,
    fontStyle: "italic",
    color: colors.mutedForeground,
  },
});
