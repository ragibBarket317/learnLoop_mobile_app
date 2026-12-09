import { useState } from "react";

import { FormMessage } from "@/components/shared/form-message";
import { Button } from "@/components/ui/button";
import { PasswordField } from "@/components/ui/password-field";
import { TextField } from "@/components/ui/text-field";
import { getErrorMessage } from "@/lib/api-client";
import { useAuth } from "../hooks/use-auth";
import { validateEmail, validateName, validateNewPassword } from "../lib/validate-auth-form";

// Reminders are sent at the user's local evening, so the server needs their timezone.
function getPhoneTimezone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Dhaka";
}

export function SignupForm() {
  const { signup } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  async function handleSignup() {
    const validationError = validateName(name) ?? validateEmail(email) ?? validateNewPassword(password);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setIsSaving(true);

    try {
      await signup({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        timezone: getPhoneTimezone(),
      });
    } catch (signupError) {
      setError(getErrorMessage(signupError));
      setIsSaving(false);
    }
  }

  return (
    <>
      <TextField label="Name" value={name} onChangeText={setName} placeholder="তোমার নাম" autoComplete="name" />
      <TextField
        label="Email"
        value={email}
        onChangeText={setEmail}
        placeholder="tumi@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />
      <PasswordField
        label="Password"
        value={password}
        onChangeText={setPassword}
        placeholder="কমপক্ষে ৮ অক্ষর"
        autoComplete="new-password"
      />
      <FormMessage message={error} />
      <Button title="Create account" loadingTitle="Creating" isLoading={isSaving} onPress={handleSignup} />
    </>
  );
}
