import { useState } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

import { colors, fontSize, radius, spacing } from "@/config/theme";

type LessonFilePageProps = {
  uri: string;
  pageNumber: number;
  width: number;
};

// A4 portrait, used until the real image size is known.
const DEFAULT_ASPECT_RATIO = 1 / 1.414;

/** One page (or the whole image) of a lesson file, sized to its real shape once loaded. */
export function LessonFilePage({ uri, pageNumber, width }: LessonFilePageProps) {
  const [aspectRatio, setAspectRatio] = useState(DEFAULT_ASPECT_RATIO);
  const [state, setState] = useState<"loading" | "loaded" | "failed">("loading");

  return (
    <View style={[styles.page, { width, aspectRatio }]}>
      <Image
        source={{ uri }}
        accessibilityLabel={`Page ${pageNumber}`}
        style={styles.image}
        resizeMode="contain"
        onLoad={(event) => {
          const { width: imageWidth, height: imageHeight } = event.nativeEvent.source;
          if (imageWidth && imageHeight) setAspectRatio(imageWidth / imageHeight);
          setState("loaded");
        }}
        onError={() => setState("failed")}
      />
      {state === "loading" ? <ActivityIndicator style={styles.spinner} color={colors.primary} /> : null}
      {state === "failed" ? (
        <Text style={styles.error}>পৃষ্ঠাটা লোড হলো না 😕 ইন্টারনেট দেখে আবার খোলো।</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  spinner: {
    position: "absolute",
    top: spacing.xl,
    alignSelf: "center",
  },
  error: {
    position: "absolute",
    top: spacing.xl,
    left: spacing.md,
    right: spacing.md,
    color: colors.destructive,
    fontSize: fontSize.sm,
    textAlign: "center",
  },
});
