import { useState } from "react";

import { Button } from "@/components/ui/button";
import { API_URL } from "@/config/env";
import { useAction } from "@/hooks/use-action";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { createClaudeToken, disconnectClaude } from "../api";
import { ClaudeSetupSteps } from "./claude-setup-steps";
import { ConnectionStatus } from "./connection-status";
import { CopyField } from "./copy-field";

const CONNECTOR_URL = `${API_URL}/api/mcp`;

type ClaudeConnectionFormProps = {
  isConnected: boolean;
};

export function ClaudeConnectionForm({ isConnected }: ClaudeConnectionFormProps) {
  const { refreshUser } = useAuth();
  const [newToken, setNewToken] = useState<string | null>(null);
  // No reload after creating a token: the screen keeps it until the user copies it.
  const { run, isRunning } = useAction();

  function handleCreateToken() {
    run(async () => {
      const { token } = await createClaudeToken();
      setNewToken(token);
    }, "টোকেন তৈরি! এখনই কপি করে নাও, আর কিন্তু দেখাবে না 🙈");
  }

  async function handleDisconnect() {
    const done = await run(disconnectClaude, "Claude-এর সাথে সম্পর্ক ছিন্ন 💔");
    if (done) {
      setNewToken(null);
      refreshUser();
    }
  }

  const showAsConnected = isConnected || newToken !== null;

  return (
    <>
      <ConnectionStatus
        isConnected={showAsConnected}
        description="Claude তোমার পরের লেসন খুলবে, পড়াবে, আর শেষ হলে টিকও দিয়ে দেবে।"
      />
      <CopyField label="Connector URL" value={CONNECTOR_URL} />
      {newToken ? <CopyField label="Your token (shown only once)" value={newToken} /> : null}
      <ClaudeSetupSteps />
      <Button
        title={showAsConnected ? "Create a new token" : "Create token"}
        loadingTitle="Creating"
        isLoading={isRunning}
        onPress={handleCreateToken}
      />
      {showAsConnected ? (
        <Button title="Disconnect" variant="outline" disabled={isRunning} onPress={handleDisconnect} />
      ) : null}
    </>
  );
}
