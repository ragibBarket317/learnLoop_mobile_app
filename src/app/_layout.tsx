import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { RootNavigator } from "@/components/layout/root-navigator";
import { ToastProvider } from "@/components/shared/toast/toast-provider";
import { AuthProvider } from "@/features/auth/components/auth-provider";
// Defines the background refill task when the bundle loads (Android may start the app just to run it).
import "@/features/reminders/lib/background-refill";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ToastProvider>
        <AuthProvider>
          <StatusBar style="dark" />
          <RootNavigator />
        </AuthProvider>
      </ToastProvider>
    </SafeAreaProvider>
  );
}
