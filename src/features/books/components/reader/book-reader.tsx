import { useEffect, useRef, useState } from "react";
import { Image, PixelRatio, ScrollView, StyleSheet, useWindowDimensions, View, type ScrollViewInstance } from "react-native";

import { spacing } from "@/config/theme";
import { useReaderSettings } from "../../hooks/use-reader-settings";
import { useReadingProgress } from "../../hooks/use-reading-progress";
import { getPageImageUrl, getSectionNumber, locatePage, pickPageWidth } from "../../lib/book-pages";
import { clampPage, READING_MODES } from "../../lib/reading-modes";
import type { Book } from "../../types";
import { PageImage } from "./page-image";
import { PageNavBar } from "./page-nav-bar";
import { ReaderSettingsBar } from "./reader-settings-bar";

type BookReaderProps = {
  book: Book;
  initialPage: number;
};

function getSectionLabel(book: Book, page: number) {
  const sectionNumber = getSectionNumber(book, page);
  const sectionStart = (sectionNumber - 1) * book.pagesPerSection + 1;
  const sectionEnd = Math.min(sectionStart + book.pagesPerSection - 1, book.totalPages);
  const pagesInSection = sectionEnd - sectionStart + 1;
  return `সেকশন ${sectionNumber} · পৃষ্ঠা ${sectionStart}–${sectionEnd} · ${pagesInSection}টার মধ্যে ${page - sectionStart + 1}`;
}

/** Shows one page at a time as an image that Cloudinary renders from the PDF. The page is saved as you go. */
export function BookReader({ book, initialPage }: BookReaderProps) {
  const [page, setPage] = useState(() => clampPage(initialPage, book.totalPages));
  const { mode, zoom, setMode, changeZoom } = useReaderSettings();
  const { width: screenWidth } = useWindowDimensions();
  const scrollRef = useRef<ScrollViewInstance>(null);

  useReadingProgress(book.id, page);

  const pageWidth = Math.round((screenWidth - spacing.md * 2) * zoom);
  const imageWidth = pickPageWidth(pageWidth, PixelRatio.get());

  function getPageUrl(target: number) {
    const located = locatePage(book, target);
    return located ? getPageImageUrl(located.file, located.filePage, imageWidth) : null;
  }

  const pageUrl = getPageUrl(page);
  const nextPageUrl = page < book.totalPages ? getPageUrl(page + 1) : null;

  // Start each page at the top, and load the next page in the background so turning is instant.
  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
    if (nextPageUrl) Image.prefetch(nextPageUrl).catch(() => {});
  }, [page, nextPageUrl]);

  function goTo(target: number) {
    setPage(clampPage(target, book.totalPages));
  }

  return (
    <View style={[styles.screen, { backgroundColor: READING_MODES[mode].surface }]}>
      <ReaderSettingsBar
        sectionLabel={getSectionLabel(book, page)}
        mode={mode}
        zoom={zoom}
        onModeChange={setMode}
        onZoom={changeZoom}
      />
      <ScrollView ref={scrollRef} contentContainerStyle={styles.content}>
        {/* Sideways scrolling, for when the page is zoomed wider than the screen. */}
        <ScrollView horizontal contentContainerStyle={styles.pageRow}>
          {pageUrl ? <PageImage uri={pageUrl} pageNumber={page} width={pageWidth} mode={mode} /> : null}
        </ScrollView>
      </ScrollView>
      <PageNavBar page={page} totalPages={book.totalPages} onPageChange={goTo} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    paddingVertical: spacing.lg,
  },
  pageRow: {
    paddingHorizontal: spacing.md,
  },
});
