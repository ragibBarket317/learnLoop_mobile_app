import { useState } from "react";

import { Button } from "@/components/ui/button";
import { PasswordField } from "@/components/ui/password-field";
import { TextField } from "@/components/ui/text-field";
import { saveResendSettings } from "../api";
import { DEFAULT_EMAIL_FROM } from "../constants";
import { useSettingsAction } from "../hooks/use-settings-action";

type EmailSettingsFormProps = {
  from?: string;
  /** Only when settings are already saved: closes the form without saving. */
  onCancel?: () => void;
  onSaved: () => void;
};

export function EmailSettingsForm({ from, onCancel, onSaved }: EmailSettingsFormProps) {
  const [apiKey, setApiKey] = useState("");
  const [fromAddress, setFromAddress] = useState(from ?? DEFAULT_EMAIL_FROM);
  const { run, isRunning } = useSettingsAction();

  async function handleSave() {
    const saved = await run(
      () => saveResendSettings(apiKey.trim(), fromAddress.trim()),
      "Resend সেটআপ সেভ হলো 📮 এবার একটা টেস্ট ইমেইল পাঠিয়ে দেখো।",
    );
    if (saved) {
      setApiKey("");
      onSaved();
    }
  }

  return (
    <>
      <PasswordField label="Resend API key" value={apiKey} onChangeText={setApiKey} placeholder="re_..." />
      <TextField label="From" value={fromAddress} onChangeText={setFromAddress} autoCapitalize="none" />
      <Button
        title="Save email settings"
        loadingTitle="Saving"
        isLoading={isRunning}
        disabled={!apiKey.trim() || !fromAddress.trim()}
        onPress={handleSave}
      />
      {onCancel ? <Button title="Cancel" variant="outline" onPress={onCancel} /> : null}
    </>
  );
}
