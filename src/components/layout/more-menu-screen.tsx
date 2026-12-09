import { StyleSheet, Text } from "react-native";

import { ScreenScrollView } from "@/components/shared/screen-scroll-view";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { moreMenuItems } from "@/config/navigation";
import { colors, fontSize } from "@/config/theme";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { MoreMenuRow } from "./more-menu-row";

export function MoreMenuScreen() {
  const { user, logout } = useAuth();

  return (
    <ScreenScrollView>
      {user ? (
        <Card>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.email}>{user.email}</Text>
        </Card>
      ) : null}

      <Card style={styles.menu}>
        {moreMenuItems.map((item) => (
          <MoreMenuRow key={item.title} item={item} />
        ))}
      </Card>

      <Button title="Log out" variant="outline" onPress={logout} />
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  name: {
    fontSize: fontSize.lg,
    fontWeight: "700",
    color: colors.foreground,
  },
  email: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  menu: {
    paddingVertical: 4,
    gap: 0,
  },
});
