import { useState } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

import { colors, fontSize, radius, spacing } from "@/config/theme";
import { DEFAULT_PAGE_ASPECT_RATIO, READING_MODES } from "../../lib/reading-modes";
import type { ReadingMode } from "../../types";

type PageImageProps = {
  uri: string;
  pageNumber: number;
  width: number;
  mode: ReadingMode;
};

/** One PDF page as an image, tinted for the reading mode by blend-mode layers on top. */
export function PageImage({ uri, pageNumber, width, mode }: PageImageProps) {
  const [aspectRatio, setAspectRatio] = useState<number>(DEFAULT_PAGE_ASPECT_RATIO);
  const [loadedUri, setLoadedUri] = useState<string | null>(null);
  const [failedUri, setFailedUri] = useState<string | null>(null);

  const isLoading = uri !== loadedUri && uri !== failedUri;
  const overlays = READING_MODES[mode].overlays;

  return (
    <View style={[styles.page, { width, aspectRatio }]}>
      <Image
        source={{ uri }}
        accessibilityLabel={`Page ${pageNumber}`}
        style={[styles.image, isLoading && styles.loadingImage]}
        resizeMode="contain"
        onLoad={(event) => {
          const { width: imageWidth, height: imageHeight } = event.nativeEvent.source;
          if (imageWidth && imageHeight) setAspectRatio(imageWidth / imageHeight);
          setLoadedUri(uri);
        }}
        onError={() => setFailedUri(uri)}
      />
      {overlays.map((overlay) => (
        <View
          key={overlay.blend + overlay.color}
          pointerEvents="none"
          style={[StyleSheet.absoluteFill, { backgroundColor: overlay.color, mixBlendMode: overlay.blend }]}
        />
      ))}
      {isLoading ? <ActivityIndicator style={styles.spinner} size="large" color={colors.primary} /> : null}
      {uri === failedUri ? (
        <Text style={styles.error}>পৃষ্ঠাটা লোড হলো না 😕 ইন্টারনেট ঠিক আছে কিনা দেখে আবার চেষ্টা করো।</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    // Keeps the blend layers mixing with the page only, not with the screen behind it.
    isolation: "isolate",
    backgroundColor: colors.card,
    borderRadius: radius.sm,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  loadingImage: {
    opacity: 0.4,
  },
  spinner: {
    position: "absolute",
    top: 96,
    alignSelf: "center",
  },
  error: {
    position: "absolute",
    top: spacing.xl,
    left: spacing.md,
    right: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.destructiveSoft,
    color: colors.destructive,
    fontSize: fontSize.sm,
  },
});
