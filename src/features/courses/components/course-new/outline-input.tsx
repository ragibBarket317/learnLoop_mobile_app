import { StyleSheet, Text } from "react-native";

import { Card } from "@/components/ui/card";
import { TextAreaField } from "@/components/ui/text-area-field";
import { colors, fontSize } from "@/config/theme";

const PLACEHOLDER = `# মডিউল ১: শুরুর কথা
- ডাটাবেস কী জিনিস
- DBMS কী জিনিস
- ACID প্রপার্টি

# মডিউল ২: টেবিল
- ডাটা টাইপ
- রো বানানো, বদলানো আর মোছা`;

type OutlineInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export function OutlineInput({ value, onChange }: OutlineInputProps) {
  return (
    <Card>
      <TextAreaField
        label="Course outline"
        value={value}
        onChangeText={onChange}
        placeholder={PLACEHOLDER}
        minHeight={240}
        autoCapitalize="none"
      />
      <Text style={styles.help}>
        কোর্স পেজ থেকে পুরো আউটলাইনটা একবারে পেস্ট করে দাও। যে লাইন #, Module 1, Section 1 বা মডিউল ১ দিয়ে শুরু, সেটা
        মডিউল হবে। নম্বর দেওয়া আউটলাইন (1. / 1.1), ইন্ডেন্ট বা বুলেট দেওয়া লেসন, মাঝে ফাঁকা লাইন সবই চলবে। নিচের
        প্রিভিউতে মিলিয়ে নাও।
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  help: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
