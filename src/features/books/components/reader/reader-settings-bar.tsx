import { StyleSheet, Text, View } from "react-native";

import { ChoiceChips } from "@/components/ui/choice-chips";
import { IconButton } from "@/components/ui/icon-button";
import { colors, fontSize, spacing } from "@/config/theme";
import { READING_MODE_ORDER, READING_MODES, ZOOM } from "../../lib/reading-modes";
import type { ReadingMode } from "../../types";

type ReaderSettingsBarProps = {
  sectionLabel: string;
  mode: ReadingMode;
  zoom: number;
  onModeChange: (mode: ReadingMode) => void;
  onZoom: (delta: number) => void;
};

const modeChoices = READING_MODE_ORDER.map((mode) => ({ value: mode, label: READING_MODES[mode].label }));

export function ReaderSettingsBar({ sectionLabel, mode, zoom, onModeChange, onZoom }: ReaderSettingsBarProps) {
  return (
    <View style={styles.bar}>
      <Text style={styles.section} numberOfLines={1}>
        {sectionLabel}
      </Text>
      <View style={styles.row}>
        <View style={styles.modes}>
          <ChoiceChips label="Reading mode" choices={modeChoices} value={mode} onChange={onModeChange} />
        </View>
        <IconButton icon="remove" label="Zoom out" disabled={zoom <= ZOOM.min} onPress={() => onZoom(-ZOOM.step)} />
        <Text style={styles.zoom}>{Math.round(zoom * 100)}%</Text>
        <IconButton icon="add" label="Zoom in" disabled={zoom >= ZOOM.max} onPress={() => onZoom(ZOOM.step)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  section: {
    fontSize: 12,
    color: colors.mutedForeground,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  modes: {
    flex: 1,
  },
  zoom: {
    minWidth: 44,
    textAlign: "center",
    fontSize: fontSize.sm,
    color: colors.foreground,
  },
});
