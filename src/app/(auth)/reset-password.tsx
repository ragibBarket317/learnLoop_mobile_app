import { useLocalSearchParams } from "expo-router";

import { AuthScreenLayout } from "@/features/auth/components/auth-screen-layout";
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";

export default function ResetPasswordPage() {
  const { token } = useLocalSearchParams<{ token?: string }>();

  return (
    <AuthScreenLayout
      title="নতুন পাসওয়ার্ড দাও"
      subtitle="কমপক্ষে ৮ অক্ষর, আর এবার মনে রাখার মতো কিছু 🧠"
      footerLinks={[{ text: "Back to log in", href: "/login" }]}
    >
      <ResetPasswordForm tokenFromLink={token || undefined} />
    </AuthScreenLayout>
  );
}
