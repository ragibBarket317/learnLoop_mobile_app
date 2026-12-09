import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { SectionTitle } from "@/components/ui/section-title";
import { colors, fontSize, radius, spacing } from "@/config/theme";
import { getSectionNumber, getSections } from "../../lib/book-pages";
import { openReader } from "../../lib/open-reader";
import type { Book } from "../../types";

type SectionGridProps = {
  book: Book;
};

/** Every section as a tile: done, the one you're in, or still ahead. Tap to open at its first page. */
export function SectionGrid({ book }: SectionGridProps) {
  const sections = getSections(book);
  const currentSection = getSectionNumber(book, book.currentPage);

  return (
    <View style={styles.wrapper}>
      <SectionTitle title="সেকশনগুলো" />
      <View style={styles.grid}>
        {sections.map((section) => {
          const isCurrent = section.number === currentSection && book.status !== "finished";
          return (
            <Pressable
              key={section.number}
              accessibilityRole="button"
              accessibilityLabel={`Open section ${section.number}`}
              onPress={() => openReader(book.id, section.startPage)}
              style={({ pressed }) => [
                styles.tile,
                section.done && styles.doneTile,
                isCurrent && styles.currentTile,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.text}>
                <Text style={styles.name}>সেকশন {section.number}</Text>
                <Text style={styles.pages}>
                  পৃষ্ঠা {section.startPage}–{section.endPage}
                </Text>
              </View>
              {section.done ? <Ionicons name="checkmark" size={18} color={colors.success} /> : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: spacing.sm,
  },
  tile: {
    width: "48.5%",
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  doneTile: {
    borderColor: colors.success,
    backgroundColor: colors.successSoft,
  },
  currentTile: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  pressed: {
    opacity: 0.7,
  },
  text: {
    flex: 1,
  },
  name: {
    fontSize: fontSize.sm,
    fontWeight: "700",
    color: colors.foreground,
  },
  pages: {
    fontSize: 12,
    color: colors.mutedForeground,
  },
});
