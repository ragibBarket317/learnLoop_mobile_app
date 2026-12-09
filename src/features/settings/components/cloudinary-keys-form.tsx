import { useState } from "react";

import { Button } from "@/components/ui/button";
import { PasswordField } from "@/components/ui/password-field";
import { TextField } from "@/components/ui/text-field";
import { saveCloudinary } from "../api";
import { useSettingsAction } from "../hooks/use-settings-action";

type CloudinaryKeysFormProps = {
  cloudName?: string;
  /** Only when keys are already saved: closes the form without saving. */
  onCancel?: () => void;
  onSaved: () => void;
};

/** Cloud name, API key and secret. Field names match Cloudinary's dashboard. */
export function CloudinaryKeysForm({ cloudName, onCancel, onSaved }: CloudinaryKeysFormProps) {
  const [values, setValues] = useState({ cloudName: cloudName ?? "", apiKey: "", apiSecret: "" });
  const { run, isRunning } = useSettingsAction();
  const isFilled = Boolean(values.cloudName.trim() && values.apiKey.trim() && values.apiSecret.trim());

  function updateField(field: keyof typeof values, value: string) {
    setValues({ ...values, [field]: value });
  }

  async function handleSave() {
    // The server checks the keys with Cloudinary before saving them.
    const saved = await run(() => saveCloudinary(values), "Cloudinary জোড়া লাগল ☁️");
    if (saved) onSaved();
  }

  return (
    <>
      <TextField
        label="Cloud name"
        value={values.cloudName}
        onChangeText={(text) => updateField("cloudName", text)}
        autoCapitalize="none"
        autoCorrect={false}
      />
      <TextField
        label="API key"
        value={values.apiKey}
        onChangeText={(text) => updateField("apiKey", text)}
        autoCapitalize="none"
        autoCorrect={false}
      />
      <PasswordField label="API secret" value={values.apiSecret} onChangeText={(text) => updateField("apiSecret", text)} />
      <Button
        title="Save and connect"
        loadingTitle="Checking"
        isLoading={isRunning}
        disabled={!isFilled}
        onPress={handleSave}
      />
      {onCancel ? <Button title="Cancel" variant="outline" onPress={onCancel} /> : null}
    </>
  );
}
