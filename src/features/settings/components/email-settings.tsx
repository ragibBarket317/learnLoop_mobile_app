import { useState } from "react";

import { Button } from "@/components/ui/button";
import type { User } from "@/features/user/types";
import { removeResendSettings, sendTestEmail } from "../api";
import { useSettingsAction } from "../hooks/use-settings-action";
import { ConnectionStatus } from "./connection-status";
import { EmailSettingsForm } from "./email-settings-form";
import { EmailSettingsHelp } from "./email-settings-help";
import { SavedValues } from "./saved-values";

type EmailSettingsProps = {
  user: User;
};

/** The user's own Resend account for reminder and report emails. */
export function EmailSettings({ user }: EmailSettingsProps) {
  const { connected, apiKeyHint, from } = user.resend;
  const [isEditing, setIsEditing] = useState(!connected);
  const { run, isRunning } = useSettingsAction();

  // The phone can't see whether the server has a default key, so this text covers both cases.
  const description = connected
    ? `সব ইমেইল তোমার নিজের Resend অ্যাকাউন্ট দিয়ে ${user.email}-এ যাচ্ছে।`
    : "নিজের Resend key বসাও। না বসালে অ্যাপের ডিফল্ট সেটআপ থাকলে সেটা দিয়ে যাবে, না থাকলে ইমেইল যাবে না 📭";

  return (
    <>
      <ConnectionStatus isConnected={connected} description={description} />

      {isEditing ? (
        <>
          <EmailSettingsHelp />
          <EmailSettingsForm
            from={from}
            onCancel={connected ? () => setIsEditing(false) : undefined}
            onSaved={() => setIsEditing(false)}
          />
        </>
      ) : (
        <>
          <SavedValues
            rows={[
              { label: "API key", value: apiKeyHint },
              { label: "From", value: from },
            ]}
          />
          <Button
            title="Send test email"
            loadingTitle="Sending"
            isLoading={isRunning}
            onPress={() => run(sendTestEmail, `টেস্ট ইমেইল গেছে ${user.email}-এ 📬 ইনবক্স দেখো!`)}
          />
          <Button title="Change settings" variant="outline" disabled={isRunning} onPress={() => setIsEditing(true)} />
          <Button
            title="Disconnect"
            variant="outline"
            disabled={isRunning}
            onPress={() => run(removeResendSettings, "Resend key সরিয়ে দিলাম")}
          />
        </>
      )}
    </>
  );
}
