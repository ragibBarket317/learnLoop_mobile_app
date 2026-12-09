import { useAuth } from "@/features/auth/hooks/use-auth";
import { useAction } from "@/hooks/use-action";

/** Runs a settings change (Cloudinary, Resend, Claude...) and then reloads the user, so the screen shows it. */
export function useSettingsAction() {
  const { refreshUser } = useAuth();
  return useAction(refreshUser);
}
