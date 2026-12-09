import { router } from "expo-router";
import { useState } from "react";

import { FormMessage } from "@/components/shared/form-message";
import { Button } from "@/components/ui/button";
import { PasswordField } from "@/components/ui/password-field";
import { TextField } from "@/components/ui/text-field";
import { useToast } from "@/hooks/use-toast";
import { getErrorMessage } from "@/lib/api-client";
import { resetPasswordRequest } from "../api";
import { readResetToken } from "../lib/read-reset-token";
import { validateNewPassword } from "../lib/validate-auth-form";

type ResetPasswordFormProps = {
  /** From a learnloop://reset-password?token=... link. Without it the user pastes the email's link. */
  tokenFromLink?: string;
};

export function ResetPasswordForm({ tokenFromLink }: ResetPasswordFormProps) {
  const toast = useToast();
  const [resetLink, setResetLink] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  async function handleSave() {
    const token = tokenFromLink ?? readResetToken(resetLink);
    const validationError = token ? validateNewPassword(password) : "ইমেইলের রিসেট লিংকটা পেস্ট করো।";
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setIsSaving(true);

    try {
      await resetPasswordRequest(token, password);
      toast.success("পাসওয়ার্ড বদলে গেছে! এবার নতুনটা দিয়ে লগ ইন করো, আর ভুলো না কিন্তু 😉");
      router.replace("/login");
    } catch (resetError) {
      setError(getErrorMessage(resetError));
      setIsSaving(false);
    }
  }

  return (
    <>
      {tokenFromLink ? null : (
        <TextField
          label="Reset link from the email"
          value={resetLink}
          onChangeText={setResetLink}
          placeholder="https://.../reset-password?token=..."
          autoCapitalize="none"
          autoCorrect={false}
        />
      )}
      <PasswordField
        label="New password"
        value={password}
        onChangeText={setPassword}
        placeholder="কমপক্ষে ৮ অক্ষর"
        autoComplete="new-password"
        onSubmitEditing={handleSave}
      />
      <FormMessage message={error} />
      <Button title="Save new password" loadingTitle="Saving" isLoading={isSaving} onPress={handleSave} />
    </>
  );
}
