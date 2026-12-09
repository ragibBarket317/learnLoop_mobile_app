import { useState } from "react";

import { Button } from "@/components/ui/button";
import type { User } from "@/features/user/types";
import { removeCloudinary, testCloudinary } from "../../api";
import { useSettingsAction } from "../../hooks/use-settings-action";
import { CloudinaryKeysForm } from "../cloudinary-keys-form";
import { ConnectionStatus } from "../connection-status";
import { SavedValues } from "../saved-values";
import { SettingsSection } from "../settings-section";

type CloudinaryTabProps = {
  user: User;
};

export function CloudinaryTab({ user }: CloudinaryTabProps) {
  const { connected, cloudName, apiKeyHint } = user.cloudinary;
  const [isEditing, setIsEditing] = useState(!connected);
  const { run, isRunning } = useSettingsAction();

  return (
    <SettingsSection
      title="Cloudinary"
      description="তোমার বইয়ের PDF থাকে তোমার নিজের Cloudinary অ্যাকাউন্টে। Secret টা এনক্রিপ্ট করে রাখা হয়।"
    >
      <ConnectionStatus
        isConnected={connected}
        description="এগুলো পাবে Cloudinary ড্যাশবোর্ডের API Keys-এ। ফ্রি অ্যাকাউন্টেই পড়া চলবে। আসল PDF ফাইলও খুলতে চাইলে Cloudinary-র Settings → Security-তে Allow delivery of PDF and ZIP files চালু করে দাও।"
      />

      {isEditing ? (
        <CloudinaryKeysForm
          cloudName={cloudName}
          onCancel={connected ? () => setIsEditing(false) : undefined}
          onSaved={() => setIsEditing(false)}
        />
      ) : (
        <>
          <SavedValues
            rows={[
              { label: "Cloud name", value: cloudName },
              { label: "API key", value: apiKeyHint },
            ]}
          />
          <Button
            title="Test connection"
            loadingTitle="Checking"
            isLoading={isRunning}
            onPress={() => run(testCloudinary, "Cloudinary একদম ফিট! ✅")}
          />
          <Button title="Change keys" variant="outline" disabled={isRunning} onPress={() => setIsEditing(true)} />
          <Button
            title="Disconnect"
            variant="outline"
            disabled={isRunning}
            onPress={() => run(removeCloudinary, "Cloudinary-র সাথে সংযোগ বিচ্ছিন্ন")}
          />
        </>
      )}
    </SettingsSection>
  );
}
