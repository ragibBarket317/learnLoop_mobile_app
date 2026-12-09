import { Linking, StyleSheet, Text, View } from "react-native";

import { colors, fontSize, spacing } from "@/config/theme";

/** How to get a Resend API key, step by step. */
export function EmailSettingsHelp() {
  return (
    <View style={styles.list}>
      <Text style={styles.step}>
        1.{" "}
        <Text style={styles.link} accessibilityRole="link" onPress={() => Linking.openURL("https://resend.com")}>
          resend.com
        </Text>
        -এ একটা ফ্রি অ্যাকাউন্ট খোলো।
      </Text>
      <Text style={styles.step}>
        2. API Keys → Create API Key-এ নতুন key বানাও। Permission Sending access দিলেই চলবে।
      </Text>
      <Text style={styles.step}>
        3. নিজের ডোমেইন না থাকলে From রাখো LearnLoop &lt;onboarding@resend.dev&gt;। তখন ইমেইল যাবে শুধু তোমার Resend
        অ্যাকাউন্টের ইমেইলে, তাই এখানকার প্রোফাইলেও সেই ইমেইলটাই রাখো।
      </Text>
      <Text style={styles.step}>
        4. Domains-এ নিজের ডোমেইন ভেরিফাই করলে From-এ সেই ডোমেইনের ঠিকানা দিতে পারবে, যেমন LearnLoop
        &lt;hello@tomar-domain.com&gt;।
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.xs,
  },
  step: {
    fontSize: fontSize.sm,
    color: colors.foreground,
  },
  link: {
    color: colors.primary,
    fontWeight: "600",
  },
});
