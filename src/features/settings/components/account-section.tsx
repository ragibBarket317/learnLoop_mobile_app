import { StyleSheet, Text } from "react-native";

import { Button } from "@/components/ui/button";
import { colors, fontSize } from "@/config/theme";
import { logoutEverywhereRequest } from "@/features/auth/api";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useAction } from "@/hooks/use-action";
import { confirm } from "@/lib/confirm";

export function AccountSection() {
  const { logout } = useAuth();
  const { run, isRunning } = useAction(logout);

  async function handleLogoutEverywhere() {
    const agreed = await confirm({
      title: "সব ডিভাইস থেকে বের হবে?",
      message: "ফোন, ল্যাপটপ, সব জায়গায় আবার লগইন করতে হবে।",
      confirmText: "Log out everywhere",
    });
    if (agreed) run(logoutEverywhereRequest, "সব ডিভাইস থেকে লগ আউট হয়ে গেছে 👋");
  }

  return (
    <>
      <Text style={styles.help}>পুরনো বা অন্যের ডিভাইসে লগ ইন করা থাকলে এটা চাপো। এখান থেকেও বের হয়ে যাবে।</Text>
      <Button
        title="Log out everywhere"
        variant="destructive"
        loadingTitle="Logging out"
        isLoading={isRunning}
        onPress={handleLogoutEverywhere}
      />
      <Button title="Log out" variant="outline" onPress={logout} />
    </>
  );
}

const styles = StyleSheet.create({
  help: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
