import type { User } from "@/features/user/types";
import { EmailSettings } from "../email-settings";
import { NotificationPreferencesForm } from "../notification-preferences-form";
import { SettingsSection } from "../settings-section";

type NotificationsTabProps = {
  user: User;
};

export function NotificationsTab({ user }: NotificationsTabProps) {
  return (
    <>
      <SettingsSection title="নোটিফিকেশন" description="কোন কোন রিমাইন্ডার চাও, বেছে নাও।">
        <NotificationPreferencesForm preferences={user.notifications} />
      </SettingsSection>
      <SettingsSection
        title="ইমেইল (Resend)"
        description="রিমাইন্ডার আর রিপোর্টের ইমেইল কোন Resend অ্যাকাউন্ট দিয়ে যাবে, সেটা এখানে ঠিক করো। Key টা এনক্রিপ্ট করে রাখা হয়।"
      >
        <EmailSettings user={user} />
      </SettingsSection>
    </>
  );
}
