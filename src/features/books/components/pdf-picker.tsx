import Ionicons from "@expo/vector-icons/Ionicons";
import * as DocumentPicker from "expo-document-picker";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { ProgressBar } from "@/components/ui/progress-bar";
import { colors, fontSize, radius, spacing } from "@/config/theme";
import { FREE_PLAN_LIMIT_BYTES, formatBytes } from "../lib/pdf-files";
import type { PickedPdf } from "../types";

type PdfPickerProps = {
  pdf: PickedPdf | null;
  onChange: (pdf: PickedPdf) => void;
  /** 0–100 while uploading, else null. */
  progress: number | null;
  disabled?: boolean;
};

export function PdfPicker({ pdf, onChange, progress, disabled = false }: PdfPickerProps) {
  async function pickPdf() {
    const result = await DocumentPicker.getDocumentAsync({ type: "application/pdf", copyToCacheDirectory: true });
    if (result.canceled) return;

    const asset = result.assets[0];
    onChange({ uri: asset.uri, name: asset.name, size: asset.size, webFile: asset.file });
  }

  const isTooBig = pdf?.size !== undefined && pdf.size > FREE_PLAN_LIMIT_BYTES;

  return (
    <View style={styles.wrapper}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Choose a PDF"
        disabled={disabled}
        onPress={pickPdf}
        style={({ pressed }) => [styles.box, pressed && styles.pressed, disabled && styles.disabled]}
      >
        <Ionicons name="document-text-outline" size={28} color={colors.mutedForeground} />
        <Text style={styles.name}>{pdf ? pdf.name : "একটা PDF বেছে নাও"}</Text>
        <Text style={styles.muted}>
          {pdf?.size !== undefined ? formatBytes(pdf.size) : "সোজা তোমার Cloudinary অ্যাকাউন্টে চলে যাবে।"}
        </Text>
      </Pressable>

      {isTooBig ? (
        <Text style={styles.warning}>
          ফাইলটা ১০ MB-র বেশি মোটা! Cloudinary-র ফ্রি প্ল্যান হয়তো নেবে না। PDF টা কয়েক ভাগ করে একই বইয়ে একটা একটা করে
          যোগ করো।
        </Text>
      ) : null}

      {progress !== null ? (
        <View style={styles.progress}>
          <ProgressBar percent={progress} />
          <Text style={styles.muted}>Uploading {progress}%</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  box: {
    alignItems: "center",
    gap: spacing.xs,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.border,
    backgroundColor: colors.muted,
  },
  pressed: {
    opacity: 0.7,
  },
  disabled: {
    opacity: 0.5,
  },
  name: {
    fontSize: fontSize.md,
    fontWeight: "600",
    color: colors.foreground,
    textAlign: "center",
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    textAlign: "center",
  },
  warning: {
    fontSize: fontSize.sm,
    color: colors.warning,
  },
  progress: {
    gap: spacing.xs,
  },
});
