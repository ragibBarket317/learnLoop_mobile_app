import { useState } from "react";
import { type LayoutChangeEvent, StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { colors, fontSize, spacing } from "@/config/theme";
import { getLessonPageImageUrls } from "../../lib/lesson-files";
import type { LessonFile } from "../../types";
import { LessonFilePage } from "./lesson-file-page";

type LessonFileViewerProps = {
  file: LessonFile;
  onBack: () => void;
};

/** Cloudinary sizes each page to this width, enough for a sharp page on a phone. */
const PAGE_WIDTH = 1200;

// A Dialog has no lazy list, so long PDFs load a few pages at a time.
const PAGES_PER_STEP = 10;

/** Shown inside the lesson files dialog: every page of the file, one under another. */
export function LessonFileViewer({ file, onBack }: LessonFileViewerProps) {
  const [width, setWidth] = useState(0);
  const [visibleCount, setVisibleCount] = useState(PAGES_PER_STEP);
  const pageUrls = getLessonPageImageUrls(file, PAGE_WIDTH);

  function handleLayout(event: LayoutChangeEvent) {
    setWidth(event.nativeEvent.layout.width);
  }

  return (
    <View style={styles.wrapper} onLayout={handleLayout}>
      <Button title="Back to files" variant="outline" onPress={onBack} />
      <Text style={styles.name}>{file.originalName}</Text>
      {width > 0
        ? pageUrls.slice(0, visibleCount).map((uri, index) => (
            <LessonFilePage key={uri} uri={uri} pageNumber={index + 1} width={width} />
          ))
        : null}
      {visibleCount < pageUrls.length ? (
        <Button
          title={`Show more pages (${visibleCount}/${pageUrls.length})`}
          variant="outline"
          onPress={() => setVisibleCount((count) => count + PAGES_PER_STEP)}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.md,
  },
  name: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
