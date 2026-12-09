import { Link, type Href } from "expo-router";
import type { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors, fontSize, spacing } from "@/config/theme";
import { AuthHeader } from "./auth-header";

type FooterLink = {
  text: string;
  href: Href;
};

type AuthScreenLayoutProps = {
  title: string;
  subtitle: string;
  footerLinks: FooterLink[];
  children: ReactNode;
};

/** The shared frame of the login, signup and forgot password screens. */
export function AuthScreenLayout({ title, subtitle, footerLinks, children }: AuthScreenLayoutProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Keeps the inputs above the keyboard on iOS; Android does this on its own. */}
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <AuthHeader title={title} subtitle={subtitle} />
          {children}
          {footerLinks.map((link) => (
            <Link key={link.text} href={link.href} replace style={styles.link}>
              <Text>{link.text}</Text>
            </Link>
          ))}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    padding: spacing.xl,
    gap: spacing.lg,
  },
  link: {
    fontSize: fontSize.md,
    color: colors.primary,
    fontWeight: "600",
    textAlign: "center",
    paddingVertical: spacing.sm,
  },
});
