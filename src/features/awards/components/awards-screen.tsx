import { StyleSheet, View } from "react-native";

import { EmptyState } from "@/components/shared/empty-state";
import { ErrorView } from "@/components/shared/error-view";
import { LoadingView } from "@/components/shared/loading-view";
import { ScreenScrollView } from "@/components/shared/screen-scroll-view";
import { SectionTitle } from "@/components/ui/section-title";
import { useApiQuery } from "@/hooks/use-api-query";
import { getAwards } from "../api";
import { AwardItem } from "./award-item";
import { BadgeTile } from "./badge-tile";

export function AwardsScreen() {
  const { data, error, isLoading, isRefreshing, refresh } = useApiQuery(getAwards);

  if (isLoading) return <LoadingView />;
  if (!data) return <ErrorView message={error ?? ""} onRetry={refresh} />;

  return (
    <ScreenScrollView isRefreshing={isRefreshing} onRefresh={refresh}>
      <SectionTitle title="ব্যাজ" />
      <View style={styles.grid}>
        {data.badges.map((badge) => (
          <BadgeTile key={badge.key} badge={badge} />
        ))}
      </View>

      <SectionTitle title="ট্রফি রুম" />
      {data.awards.length === 0 ? (
        <EmptyState
          title="ট্রফি রুম এখনো ফাঁকা 🏆"
          description="একটা মডিউল শেষ করো, প্রথম ট্রফিটা এখানে এসে বসবে।"
        />
      ) : null}
      {data.awards.map((award) => (
        <AwardItem key={award.id} award={award} />
      ))}
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },
});
