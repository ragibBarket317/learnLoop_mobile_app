import { useEffect, useState } from "react";
import { Platform, StyleSheet, Text } from "react-native";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { colors, fontSize } from "@/config/theme";
import { useToast } from "@/hooks/use-toast";
import { useRegenerateMessages } from "../../hooks/use-regenerate-messages";
import { getKeyHint, getSavedGroqApiKey, hasGroqKeyInEnv, saveGroqApiKey } from "../../lib/groq-key-storage";
import { loadReminderSettings, saveReminderSettings } from "../../lib/reminder-settings-storage";

/** The Groq key and model that write the reminder texts. Saving writes a fresh week of messages. */
export function GroqSettingsForm() {
  const toast = useToast();
  const [savedKey, setSavedKey] = useState("");
  const [newKey, setNewKey] = useState("");
  const [model, setModel] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const { writeNewMessages, isWriting } = useRegenerateMessages();

  useEffect(() => {
    getSavedGroqApiKey().then(setSavedKey);
    loadReminderSettings().then((settings) => setModel(settings.groqModel));
  }, []);

  if (Platform.OS !== "android") return null;

  async function save() {
    setIsSaving(true);
    try {
      const trimmedKey = newKey.trim();
      if (trimmedKey) {
        await saveGroqApiKey(trimmedKey);
        setSavedKey(trimmedKey);
        setNewKey("");
      }

      // Read again so a reminder change made a moment ago on this screen isn't overwritten.
      const settings = await loadReminderSettings();
      await saveReminderSettings({ ...settings, groqModel: model.trim() || settings.groqModel });
    } catch {
      toast.error(new Error("সেভ করতে পারলাম না 😕 আবার চেষ্টা করো।"));
      return;
    } finally {
      setIsSaving(false);
    }

    // Writing a week of messages is the real test of the key and model, and its toast says how it went.
    await writeNewMessages();
  }

  return (
    <>
      <Text style={styles.help}>{describeKeyStatus(savedKey)}</Text>
      <TextField
        label="Groq API key"
        value={newKey}
        onChangeText={setNewKey}
        placeholder="gsk_..."
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
      />
      <TextField label="Model" value={model} onChangeText={setModel} autoCapitalize="none" autoCorrect={false} />
      <Button
        title="Save Groq settings"
        loadingTitle={isWriting ? "Writing messages" : "Saving"}
        isLoading={isSaving || isWriting}
        onPress={save}
      />
    </>
  );
}

function describeKeyStatus(savedKey: string) {
  if (savedKey) return `সেভ করা key: ${getKeyHint(savedKey)}। বদলাতে চাইলে নতুনটা দাও।`;
  if (hasGroqKeyInEnv()) return ".env এর key ব্যবহার হচ্ছে। চাইলে এখানে অন্য key দিতে পারো।";
  return "কোনো key নেই, তাই আপাতত আগে থেকে লেখা মেসেজ যাবে। console.groq.com থেকে ফ্রি key নাও।";
}

const styles = StyleSheet.create({
  help: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
