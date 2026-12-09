import { AuthScreenLayout } from "@/features/auth/components/auth-screen-layout";
import { SignupForm } from "@/features/auth/components/signup-form";

export default function SignupPage() {
  return (
    <AuthScreenLayout
      title="শুরু করা যাক 🚀"
      subtitle="প্রতিদিন একটু একটু করে শেখার অভ্যাস গড়ো।"
      footerLinks={[{ text: "Already have an account? Log in", href: "/login" }]}
    >
      <SignupForm />
    </AuthScreenLayout>
  );
}
