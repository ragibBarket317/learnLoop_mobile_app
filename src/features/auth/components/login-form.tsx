import { useState } from "react";

import { FormMessage } from "@/components/shared/form-message";
import { Button } from "@/components/ui/button";
import { PasswordField } from "@/components/ui/password-field";
import { TextField } from "@/components/ui/text-field";
import { getErrorMessage } from "@/lib/api-client";
import { useAuth } from "../hooks/use-auth";
import { validateEmail, validateLoginPassword } from "../lib/validate-auth-form";

export function LoginForm() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  async function handleLogin() {
    const validationError = validateEmail(email) ?? validateLoginPassword(password);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setIsSaving(true);

    try {
      // On success the root layout sees "signed_in" and opens the dashboard.
      await login({ email: email.trim().toLowerCase(), password });
    } catch (loginError) {
      setError(getErrorMessage(loginError));
      setIsSaving(false);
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
      <PasswordField
        label="Password"
        value={password}
        onChangeText={setPassword}
        placeholder="••••••••"
        autoComplete="password"
        onSubmitEditing={handleLogin}
      />
      <FormMessage message={error} />
      <Button title="Log in" loadingTitle="Logging in" isLoading={isSaving} onPress={handleLogin} />
    </>
  );
}
