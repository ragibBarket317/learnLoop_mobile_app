import { AccountSection } from "../account-section";
import { ChangePasswordForm } from "../change-password-form";
import { SettingsSection } from "../settings-section";

export function SecurityTab() {
  return (
    <>
      <SettingsSection title="পাসওয়ার্ড আর নিরাপত্তা" description="অ্যাকাউন্টটা তালা মেরে রাখো 🔐">
        <ChangePasswordForm />
      </SettingsSection>
      <SettingsSection title="সব ডিভাইস থেকে লগ আউট">
        <AccountSection />
      </SettingsSection>
    </>
  );
}
