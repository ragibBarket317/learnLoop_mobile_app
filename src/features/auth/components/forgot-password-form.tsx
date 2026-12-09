import { useState } from "react";

import { FormMessage } from "@/components/shared/form-message";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { getErrorMessage } from "@/lib/api-client";
import { forgotPasswordRequest } from "../api";
import { validateEmail } from "../lib/validate-auth-form";

// The reset link in the email opens the web app; it can also be pasted into the reset-password screen.
export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);

  async function handleSend() {
    const validationError = validateEmail(email);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setIsSending(true);

    try {
      await forgotPasswordRequest(email.trim().toLowerCase());
      setSuccess("ইমেইল চেক করো 📬 রিসেট লিংক পাঠিয়ে দিয়েছি।");
    } catch (sendError) {
      setError(getErrorMessage(sendError));
    } finally {
      setIsSending(false);
    }
  }

  return (
    <>
      <TextField
        label="Email"
        value={email}
        onChangeText={setEmail}
        placeholder="tumi@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />
      <FormMessage message={error} />
      <FormMessage message={success} tone="success" />
      <Button title="Send reset link" loadingTitle="Sending" isLoading={isSending} onPress={handleSend} />
    </>
  );
}
