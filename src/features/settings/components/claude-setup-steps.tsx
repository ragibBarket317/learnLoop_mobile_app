import { StyleSheet, Text, View } from "react-native";

import { colors, fontSize, spacing } from "@/config/theme";

const steps = [
  "Claude-এ Settings, তারপর Connectors খোলো, আর “Add custom connector” বেছে নাও।",
  "কানেক্টর URL টা পেস্ট করো।",
  "Request headers-এ Authorization যোগ করো, ভ্যালু হবে Bearer <তোমার টোকেন>।",
  "চ্যাট শুরু করে বলো: “আমার পরের লেসনটা পড়াও।”",
];

export function ClaudeSetupSteps() {
  return (
    <View style={styles.list}>
      <Text style={styles.title}>How to connect</Text>
      {steps.map((step, index) => (
        <Text key={step} style={styles.step}>
          {index + 1}. {step}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.xs,
  },
  title: {
    fontSize: fontSize.sm,
    fontWeight: "700",
    color: colors.foreground,
  },
  step: {
    fontSize: fontSize.sm,
    color: colors.foreground,
  },
});
