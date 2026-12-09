import { useLocalSearchParams } from "expo-router";
import { useState } from "react";

import { ScreenScrollView } from "@/components/shared/screen-scroll-view";
import { ChoiceChips } from "@/components/ui/choice-chips";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { ClaudeTab } from "./tabs/claude-tab";
import { CloudinaryTab } from "./tabs/cloudinary-tab";
import { NotificationsTab } from "./tabs/notifications-tab";
import { ProfileTab } from "./tabs/profile-tab";
import { SecurityTab } from "./tabs/security-tab";

type SettingsTab = "profile" | "notifications" | "claude" | "cloudinary" | "security";

const tabs: { value: SettingsTab; label: string }[] = [
  { value: "profile", label: "Profile" },
  { value: "notifications", label: "Notifications" },
  { value: "claude", label: "Claude" },
  { value: "cloudinary", label: "Cloudinary" },
  { value: "security", label: "Security" },
];

function isSettingsTab(value: string | undefined): value is SettingsTab {
  return tabs.some((tab) => tab.value === value);
}

export function SettingsScreen() {
  const { user, refreshUser } = useAuth();
  // Links like /settings?tab=cloudinary open the right tab, the same as in the web app.
  const { tab } = useLocalSearchParams<{ tab?: string }>();
  const [activeTab, setActiveTab] = useState<SettingsTab>(isSettingsTab(tab) ? tab : "profile");

  // The (app) screens only open for a logged-in user, so this is just a type guard.
  if (!user) return null;

  return (
    <ScreenScrollView onRefresh={refreshUser}>
      <ChoiceChips label="Settings sections" choices={tabs} value={activeTab} onChange={setActiveTab} />
      {activeTab === "profile" ? <ProfileTab user={user} /> : null}
      {activeTab === "notifications" ? <NotificationsTab user={user} /> : null}
      {activeTab === "claude" ? <ClaudeTab user={user} /> : null}
      {activeTab === "cloudinary" ? <CloudinaryTab user={user} /> : null}
      {activeTab === "security" ? <SecurityTab /> : null}
    </ScreenScrollView>
  );
}
