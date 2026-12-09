import { Stack } from "expo-router";

import { LoadingView } from "@/components/shared/loading-view";
import { useAuth } from "@/features/auth/hooks/use-auth";

/**
 * Shows the login screens when signed out and the app when signed in.
 * `Stack.Protected` hides a group whose guard is false, so a logged-out user can't open app screens.
 */
export function RootNavigator() {
  const { status } = useAuth();

  if (status === "loading") return <LoadingView />;

  const isSignedIn = status === "signed_in";

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={isSignedIn}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>
      <Stack.Protected guard={!isSignedIn}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );
}
