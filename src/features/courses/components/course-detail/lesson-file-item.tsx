import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, View } from "react-native";

import { IconButton } from "@/components/ui/icon-button";
import { colors, fontSize, radius, spacing } from "@/config/theme";
import { formatBytes } from "@/lib/cloudinary-upload";
import { isPdfFile } from "../../lib/lesson-files";
import type { LessonFile } from "../../types";

type LessonFileItemProps = {
  file: LessonFile;
  isDeleting: boolean;
  onOpen: () => void;
  onDelete: () => void;
};

export function LessonFileItem({ file, isDeleting, onOpen, onDelete }: LessonFileItemProps) {
  const isPdf = isPdfFile(file);
  const details = isPdf ? `${file.pages} পৃষ্ঠা · ${formatBytes(file.bytes)}` : formatBytes(file.bytes);
  const name = file.originalName || file.format.toUpperCase();

  return (
    <View style={styles.row}>
      <Ionicons
        name={isPdf ? "document-text-outline" : "image-outline"}
        size={20}
        color={colors.mutedForeground}
      />
      <View style={styles.text}>
        <Text style={styles.name} numberOfLines={1}>
          {name}
        </Text>
        <Text style={styles.muted}>{details}</Text>
      </View>
      <IconButton icon="eye-outline" label={`Open ${name}`} onPress={onOpen} />
      <IconButton
        icon="trash-outline"
        label={isDeleting ? "Deleting" : `Delete ${name}`}
        color={colors.destructive}
        disabled={isDeleting}
        onPress={onDelete}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingLeft: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
  },
  text: {
    flex: 1,
  },
  name: {
    fontSize: fontSize.md,
    fontWeight: "600",
    color: colors.foreground,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
