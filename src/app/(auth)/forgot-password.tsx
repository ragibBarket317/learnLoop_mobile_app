import { AuthScreenLayout } from "@/features/auth/components/auth-screen-layout";
import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <AuthScreenLayout
      title="পাসওয়ার্ড ভুলে গেছো? 🤔"
      subtitle="ইমেইলটা দাও, রিসেট লিংক পাঠিয়ে দিচ্ছি।"
      footerLinks={[
        { text: "I have a reset link", href: "/reset-password" },
        { text: "Back to log in", href: "/login" },
      ]}
    >
      <ForgotPasswordForm />
    </AuthScreenLayout>
  );
}
