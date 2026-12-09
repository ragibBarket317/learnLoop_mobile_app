import { router } from "expo-router";
import { StyleSheet, Text } from "react-native";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { colors, fontSize } from "@/config/theme";

/** Books live in the user's own Cloudinary account, so it has to be connected first. */
export function ConnectCloudinaryNotice() {
  return (
    <Card style={styles.card}>
      <Text style={styles.title}>আগে Cloudinary জুড়ে দাও ☁️</Text>
      <Text style={styles.description}>
        বইয়ের PDF তোমার নিজের Cloudinary অ্যাকাউন্টে থাকে। সেটিংসে গিয়ে cloud name, API key আর secret দিয়ে দাও।
      </Text>
      <Button title="Go to settings" onPress={() => router.push("/settings")} />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "stretch",
  },
  title: {
    fontSize: fontSize.lg,
    fontWeight: "700",
    color: colors.foreground,
    textAlign: "center",
  },
  description: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    textAlign: "center",
  },
});
