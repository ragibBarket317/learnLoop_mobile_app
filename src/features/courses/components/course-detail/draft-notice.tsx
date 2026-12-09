import { StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { colors, fontSize, radius, spacing } from "@/config/theme";

type DraftNoticeProps = {
  isStarting: boolean;
  onStart: () => void;
};

export function DraftNotice({ isStarting, onStart }: DraftNoticeProps) {
  return (
    <View style={styles.notice}>
      <Text style={styles.text}>
        এই কোর্সটা এখনো খসড়া। আউটলাইন যত খুশি এডিট করো। শুরু না করা পর্যন্ত এটা ড্যাশবোর্ডেও আসবে না, রিমাইন্ডারও দেবে
        না।
      </Text>
      <Button title="Start course" loadingTitle="Starting" isLoading={isStarting} onPress={onStart} />
    </View>
  );
}

const styles = StyleSheet.create({
  notice: {
    gap: spacing.md,
    padding: spacing.md,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.border,
    borderRadius: radius.md,
  },
  text: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
