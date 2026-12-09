import { StyleSheet, Text } from "react-native";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { colors, fontSize } from "@/config/theme";
import type { ComebackState } from "../types";

type ComebackBannerProps = {
  state: ComebackState;
  streak: number;
  onStart: () => void;
};

function describeGap(missedDays: number) {
  return missedDays >= 7 ? "এক সপ্তাহেরও বেশি" : `${missedDays} দিন`;
}

function getCopy(state: NonNullable<ComebackState>, streak: number) {
  if (state.kind === "never_miss_twice") {
    return {
      title: "একদিন মিস? চলে। দুইদিন? নো ওয়ে! 🙅",
      body:
        streak > 0
          ? `গতকাল ফাঁকি গেছে, সমস্যা নেই। আজ টার্গেট পূরণ করলেই তোমার ${streak} দিনের স্ট্রিক বেঁচে যাবে।`
          : "গতকাল ফাঁকি গেছে, সমস্যা নেই। কিন্তু পরপর দুইদিন মিস করলেই অভ্যাস পালিয়ে যায়। আজ একটা লেসন, ব্যস।",
    };
  }

  return {
    title: "ফিরে এসেছ! কোর্সটা তোমাকে খুব মিস করছিল 🥹",
    body: `${describeGap(state.missedDays)} দেখা নেই! মোটিভেশন দুই-তিন দিনেই পালায়, এটা একদম স্বাভাবিক। ওর অপেক্ষা না করে শুধু ১০ মিনিট দাও, একটা লেসন।`,
  };
}

/** Shown after missed days, to get the user back before the habit breaks. */
export function ComebackBanner({ state, streak, onStart }: ComebackBannerProps) {
  if (!state) return null;

  const { title, body } = getCopy(state, streak);

  return (
    <Card style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.body}>{body}</Text>
      <Button title="Start a lesson" onPress={onStart} />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    borderColor: colors.warning,
    backgroundColor: colors.warningSoft,
  },
  title: {
    fontSize: fontSize.md,
    fontWeight: "700",
    color: colors.foreground,
  },
  body: {
    fontSize: fontSize.sm,
    color: colors.foreground,
  },
});
