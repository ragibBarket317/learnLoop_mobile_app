import { useState } from "react";
import { StyleSheet, Text } from "react-native";

import { Button } from "@/components/ui/button";
import { TextAreaField } from "@/components/ui/text-area-field";
import { colors, fontSize } from "@/config/theme";
import { TEACHING_STYLE_EXAMPLE, TEACHING_STYLE_MAX_LENGTH } from "../constants";
import { useSaveProfile } from "../hooks/use-save-profile";

type TeachingStyleFormProps = {
  teachingStyle: string;
};

export function TeachingStyleForm({ teachingStyle }: TeachingStyleFormProps) {
  const [text, setText] = useState(teachingStyle);
  const { saveProfile, isSaving } = useSaveProfile();

  return (
    <>
      <TextAreaField
        label="How should Claude teach you?"
        value={text}
        onChangeText={setText}
        maxLength={TEACHING_STYLE_MAX_LENGTH}
        minHeight={200}
        placeholder="যেমন: বাংলায় পড়াও, প্রতিটা ধারণার সাথে কোড উদাহরণ দাও, শেষে ৩টা প্রশ্নের কুইজ নাও।"
      />
      {text.trim() === "" ? (
        <Button title="Use an example" variant="outline" onPress={() => setText(TEACHING_STYLE_EXAMPLE)} />
      ) : null}
      <Text style={styles.help}>
        {text.length}/{TEACHING_STYLE_MAX_LENGTH}। প্রতিটা লেসনের সাথে Claude এটা পড়ে নেবে। চ্যাটেও বলতে পারো
        “এভাবে পড়ানোটা মনে রাখো”, Claude এখানে সেভ করে দেবে।
      </Text>
      <Button
        title="Save teaching style"
        loadingTitle="Saving"
        isLoading={isSaving}
        onPress={() =>
          saveProfile(
            { teachingStyle: text.trim() },
            "পড়ানোর স্টাইল সেভ হলো 🧑‍🏫 Claude এখন থেকে এভাবেই পড়াবে।",
          )
        }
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
