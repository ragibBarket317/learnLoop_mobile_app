import { useState } from "react";

import { useAuth } from "@/features/auth/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { updateProfile, type UpdateProfileInput } from "../api";

/** Saves profile fields, shows a toast and keeps the app-wide user in sync. Returns true when saved. */
export function useSaveProfile() {
  const { setUser } = useAuth();
  const toast = useToast();
  const [isSaving, setIsSaving] = useState(false);

  async function saveProfile(input: UpdateProfileInput, successMessage: string) {
    setIsSaving(true);

    try {
      const updatedUser = await updateProfile(input);
      setUser(updatedUser);
      toast.success(successMessage);
      return true;
    } catch (error) {
      toast.error(error);
      return false;
    } finally {
      setIsSaving(false);
    }
  }

  return { saveProfile, isSaving };
}
