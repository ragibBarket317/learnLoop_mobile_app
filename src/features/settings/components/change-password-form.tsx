import { useState } from "react";

import { Button } from "@/components/ui/button";
import { PasswordField } from "@/components/ui/password-field";
import { useAction } from "@/hooks/use-action";
import { changePassword } from "../api";
import { PASSWORD_MIN_LENGTH } from "../constants";

export function ChangePasswordForm() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const { run, isRunning } = useAction();

  async function handleSave() {
    const saved = await run(
      () => changePassword(currentPassword, newPassword),
      "পাসওয়ার্ড বদলে গেছে। অন্য সব ডিভাইস থেকে বের করে দিলাম 🚪",
    );
    if (saved) {
      setCurrentPassword("");
      setNewPassword("");
    }
  }

  return (
    <>
      <PasswordField
        label="Current password"
        value={currentPassword}
        onChangeText={setCurrentPassword}
        autoComplete="current-password"
      />
      <PasswordField
        label="New password"
        value={newPassword}
        onChangeText={setNewPassword}
        autoComplete="new-password"
      />
      <Button
        title="Change password"
        loadingTitle="Saving"
        isLoading={isRunning}
        disabled={!currentPassword || newPassword.length < PASSWORD_MIN_LENGTH}
        onPress={handleSave}
      />
    </>
  );
}
