import { useRef } from "react";
import { ScrollView, StyleSheet, Text, View, type ScrollViewInstance } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, fontSize, spacing } from "@/config/theme";
import type { DailyActivity } from "@/features/habits/types";
import { buildHeatmapWeeks } from "../lib/build-heatmap";

const CELL_SIZE = 14;
const CELL_GAP = 3;

type ActivityHeatmapProps = {
  activity: DailyActivity[];
};

/** One square per day, one column per week, darker on days with more lessons. Like GitHub's graph. */
export function ActivityHeatmap({ activity }: ActivityHeatmapProps) {
  const scrollRef = useRef<ScrollViewInstance>(null);
  const weeks = buildHeatmapWeeks(activity);
  const activeDays = activity.filter((day) => day.lessonsDone > 0).length;

  return (
    <Card>
      <Text style={styles.title}>শেখার দিনগুলো 📅</Text>
      {/* Starts scrolled to the end, so the latest weeks are visible first. */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        ref={scrollRef}
        onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: false })}
        accessible
        accessibilityLabel={`${activity.length} দিনের মধ্যে ${activeDays} দিন শেখা হয়েছে`}
      >
        <View style={styles.weeks}>
          {weeks.map((week, weekIndex) => (
            <View key={weekIndex} style={styles.week}>
              {week.map((day, dayIndex) => (
                <View
                  key={day ? day.date : `empty-${dayIndex}`}
                  style={[styles.cell, { backgroundColor: day ? colors.heat[day.level] : "transparent" }]}
                />
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
      <View style={styles.legend}>
        <Text style={styles.muted}>কম</Text>
        {colors.heat.map((color) => (
          <View key={color} style={[styles.cell, { backgroundColor: color }]} />
        ))}
        <Text style={styles.muted}>বেশি</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: fontSize.md,
    fontWeight: "700",
    color: colors.foreground,
  },
  weeks: {
    flexDirection: "row",
    gap: CELL_GAP,
  },
  week: {
    gap: CELL_GAP,
  },
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    borderRadius: 3,
  },
  legend: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: spacing.xs,
  },
  muted: {
    fontSize: 12,
    color: colors.mutedForeground,
  },
});
