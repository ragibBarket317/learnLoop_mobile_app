import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, fontSize, radius, spacing } from "@/config/theme";
import { useExpanded } from "@/hooks/use-expanded";
import type { PlanMilestone } from "../../types";
import { MilestoneTimingChip } from "../milestone-timing-chip";
import { MilestoneActionsMenu } from "./milestone-actions-menu";
import { MilestoneTasks } from "./milestone-tasks";

type MilestoneSectionProps = {
  milestone: PlanMilestone;
  milestoneNumber: number;
  /** The first unfinished milestone: shown open and outlined. */
  isCurrent: boolean;
  onChanged: () => void;
};

/** A milestone that opens and closes. Only the current one starts open, to keep the screen short. */
export function MilestoneSection({ milestone, milestoneNumber, isCurrent, onChanged }: MilestoneSectionProps) {
  const { isExpanded, toggle } = useExpanded(isCurrent);
  const isDone = Boolean(milestone.completedAt);
  const tasksDone = milestone.tasks.filter((task) => task.status === "done").length;

  return (
    <Card style={isCurrent ? styles.currentCard : undefined}>
      <View style={styles.headerRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${isExpanded ? "Close" : "Open"} ${milestone.title}`}
          accessibilityState={{ expanded: isExpanded }}
          onPress={toggle}
          style={styles.header}
        >
          <View style={[styles.badge, isDone ? styles.doneBadge : isCurrent ? styles.currentBadge : null]}>
            {isDone ? (
              <Ionicons name="checkmark" size={16} color={colors.success} />
            ) : (
              <Text style={[styles.badgeText, isCurrent && styles.currentBadgeText]}>{milestoneNumber}</Text>
            )}
          </View>
          <View style={styles.headerText}>
            <Text style={[styles.title, isDone && styles.doneTitle]}>{milestone.title}</Text>
            <Text style={styles.muted}>
              {tasksDone}/{milestone.tasks.length} কাজ{isCurrent ? " · এখন এটা চলছে" : ""}
            </Text>
            <MilestoneTimingChip milestone={milestone} />
          </View>
          <Ionicons name={isExpanded ? "chevron-up" : "chevron-down"} size={18} color={colors.mutedForeground} />
        </Pressable>
        <MilestoneActionsMenu milestone={milestone} onChanged={onChanged} />
      </View>

      {isExpanded ? <MilestoneTasks milestone={milestone} onChanged={onChanged} /> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  currentCard: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  header: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  badge: {
    width: 28,
    height: 28,
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.muted,
  },
  doneBadge: {
    backgroundColor: colors.successSoft,
  },
  currentBadge: {
    backgroundColor: colors.primary,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.mutedForeground,
  },
  currentBadgeText: {
    color: colors.primaryForeground,
  },
  headerText: {
    flex: 1,
    gap: 4,
    alignItems: "flex-start",
  },
  title: {
    fontSize: fontSize.md,
    fontWeight: "700",
    color: colors.foreground,
  },
  doneTitle: {
    color: colors.mutedForeground,
  },
  muted: {
    fontSize: 12,
    color: colors.mutedForeground,
  },
});
