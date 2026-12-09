import { useState } from "react";
import { StyleSheet, Text } from "react-native";

import { Button } from "@/components/ui/button";
import { TextAreaField } from "@/components/ui/text-area-field";
import { colors, fontSize } from "@/config/theme";
import { MOTIVATION_MAX_LENGTH } from "../constants";
import { useSaveProfile } from "../hooks/use-save-profile";

type MotivationFormProps = {
  motivation: string;
};

export function MotivationForm({ motivation }: MotivationFormProps) {
  const [text, setText] = useState(motivation);
  const { saveProfile, isSaving } = useSaveProfile();

  return (
    <>
      <TextAreaField
        label="Why are you learning?"
        value={text}
        onChangeText={setText}
        maxLength={MOTIVATION_MAX_LENGTH}
        placeholder="যেমন: জুনের মধ্যে একটা ফ্রন্টএন্ড চাকরি চাই, যাতে পরিবারের পাশে দাঁড়াতে পারি।"
      />
      <Text style={styles.help}>
        {text.length}/{MOTIVATION_MAX_LENGTH}। ড্যাশবোর্ডে আর ফিরে আসার ইমেইলে দেখানো হবে।
      </Text>
      <Button
        title="Save your why"
        loadingTitle="Saving"
        isLoading={isSaving}
        onPress={() => saveProfile({ motivation: text.trim() }, "তোমার কারণ সেভ হলো 💪")}
      />
    </>
  );
}

const styles = StyleSheet.create({
  help: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
