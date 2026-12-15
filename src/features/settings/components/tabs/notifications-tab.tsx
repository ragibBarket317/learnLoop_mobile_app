import { Platform } from "react-native";

import { GroqSettingsForm } from "@/features/reminders/components/settings/groq-settings-form";
import { PhoneRemindersSettings } from "@/features/reminders/components/settings/phone-reminders-settings";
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
      <SettingsSection title="ফোনের রিমাইন্ডার" description="কখন কোন রিমাইন্ডার আসবে, এখান থেকে ঠিক করো। সময়ে চাপ দিলে বদলানো যাবে।">
        <PhoneRemindersSettings />
      </SettingsSection>
      {Platform.OS === "android" ? (
        <SettingsSection
          title="AI মেসেজ (Groq)"
          description="রিমাইন্ডারের মজার বাংলা লেখাগুলো Groq লেখে, একবারে ৭ দিনের। Key টা শুধু এই ফোনেই থাকে।"
        >
          <GroqSettingsForm />
        </SettingsSection>
      ) : null}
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
