import { StyleSheet, View } from "react-native";

import { Button } from "@/components/ui/button";
import { SectionTitle } from "@/components/ui/section-title";

type ModuleListHeaderProps = {
  isEditing: boolean;
  onToggleEditing: () => void;
};

export function ModuleListHeader({ isEditing, onToggleEditing }: ModuleListHeaderProps) {
  return (
    <View style={styles.row}>
      <SectionTitle title="মডিউলগুলো" />
      <Button
        title={isEditing ? "Done" : "Edit modules"}
        variant={isEditing ? "primary" : "outline"}
        onPress={onToggleEditing}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
});
