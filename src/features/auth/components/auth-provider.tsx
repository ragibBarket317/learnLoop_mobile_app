import { useCallback, useEffect, useState, type ReactNode } from "react";

import { setSessionExpiredHandler } from "@/lib/api-client";
import { clearTokens, getRefreshToken, saveTokens } from "@/lib/token-storage";
import { stopReminders } from "@/features/reminders/lib/stop-reminders";
import type { User } from "@/features/user/types";
import { getMe, loginRequest, signupRequest } from "../api";
import { AuthContext, type AuthStatus } from "../auth-context";
import type { LoginInput, SignupInput } from "../types";

type AuthProviderProps = {
  children: ReactNode;
};

/** Keeps the logged-in user for the whole app and restores the session when the app opens. */
export function AuthProvider({ children }: AuthProviderProps) {
  const [status, setStatus] = useState<AuthStatus>("loading");
  const [user, setUser] = useState<User | null>(null);

  const signOutLocally = useCallback(() => {
    setUser(null);
    setStatus("signed_out");
  }, []);

  useEffect(() => {
    setSessionExpiredHandler(signOutLocally);

    async function restoreSession() {
      const refreshToken = await getRefreshToken();
      if (!refreshToken) {
        setStatus("signed_out");
        return;
      }

      try {
        // apiRequest refreshes the access token on its own if it has expired.
        setUser(await getMe());
        setStatus("signed_in");
      } catch {
        setStatus("signed_out");
      }
    }

    restoreSession();
  }, [signOutLocally]);

  const login = useCallback(async (input: LoginInput) => {
    const response = await loginRequest(input);
    await saveTokens(response);
    setUser(response.user);
    setStatus("signed_in");
  }, []);

  const signup = useCallback(async (input: SignupInput) => {
    const response = await signupRequest(input);
    await saveTokens(response);
    setUser(response.user);
    setStatus("signed_in");
  }, []);

  // Tokens are not stored by the server for mobile, so deleting them from the phone logs out.
  const logout = useCallback(async () => {
    await clearTokens();
    // The next person on this phone shouldn't get the old user's goal reminders.
    await stopReminders().catch(() => {});
    signOutLocally();
  }, [signOutLocally]);

  const refreshUser = useCallback(async () => {
    try {
      setUser(await getMe());
    } catch {
      // The header just keeps the old numbers until the next refresh.
    }
  }, []);

  return (
    <AuthContext.Provider value={{ status, user, login, signup, logout, setUser, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}
