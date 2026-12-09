import * as Clipboard from "expo-clipboard";
import { StyleSheet, Text, View } from "react-native";

import { IconButton } from "@/components/ui/icon-button";
import { colors, fontSize, radius, spacing } from "@/config/theme";
import { useToast } from "@/hooks/use-toast";

type CopyFieldProps = {
  label: string;
  value: string;
};

/** A read-only value with a copy button, for URLs and tokens. */
export function CopyField({ label, value }: CopyFieldProps) {
  const toast = useToast();

  async function handleCopy() {
    await Clipboard.setStringAsync(value);
    toast.success("কপি হয়ে গেছে 📋");
  }

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.box}>
        <Text style={styles.value} selectable numberOfLines={2}>
          {value}
        </Text>
        <IconButton icon="copy-outline" label={`Copy ${label}`} color={colors.primary} onPress={handleCopy} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs,
  },
  label: {
    fontSize: fontSize.sm,
    fontWeight: "600",
    color: colors.foreground,
  },
  box: {
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.muted,
  },
  value: {
    flex: 1,
    fontSize: fontSize.sm,
    fontFamily: "monospace",
    color: colors.foreground,
  },
});
