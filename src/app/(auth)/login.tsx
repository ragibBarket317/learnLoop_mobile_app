import { AuthScreenLayout } from "@/features/auth/components/auth-screen-layout";
import { LoginForm } from "@/features/auth/components/login-form";

export default function LoginPage() {
  return (
    <AuthScreenLayout
      title="আবার স্বাগতম 👋"
      subtitle="লগইন করো, স্ট্রিকটা চালু রাখো।"
      footerLinks={[
        { text: "Forgot password?", href: "/forgot-password" },
        { text: "New here? Create an account", href: "/signup" },
      ]}
    >
      <LoginForm />
    </AuthScreenLayout>
  );
}
