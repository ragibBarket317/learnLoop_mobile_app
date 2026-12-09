import { useRef } from "react";
import { StyleSheet, View, type HostInstance } from "react-native";

import { spacing } from "@/config/theme";
import type { Award } from "../types";
import { AwardCard } from "./award-card";
import { ShareAwardButton } from "./share-award-button";

type AwardItemProps = {
  award: Award;
};

/** One trophy in the trophy room, ready to share as an image. */
export function AwardItem({ award }: AwardItemProps) {
  const cardRef = useRef<HostInstance>(null);

  return (
    <View style={styles.item}>
      <AwardCard
        ref={cardRef}
        type={award.type}
        title={award.title}
        courseTitle={award.courseTitle}
        lessonsCount={award.lessonsCount}
        daysTaken={award.daysTaken}
        earnedAt={award.earnedAt}
      />
      <ShareAwardButton cardRef={cardRef} variant="outline" />
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    gap: spacing.sm,
  },
});
