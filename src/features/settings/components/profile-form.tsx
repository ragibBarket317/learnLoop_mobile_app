import { useState } from "react";

import { Button } from "@/components/ui/button";
import { ChoiceChips } from "@/components/ui/choice-chips";
import { TextField } from "@/components/ui/text-field";
import type { User } from "@/features/user/types";
import { TIMEZONES } from "../constants";
import { useSaveProfile } from "../hooks/use-save-profile";

/** The listed timezones, plus the user's own if it is not one of them. */
function getTimezoneChoices(current: string) {
  const choices = TIMEZONES.map((zone) => ({ value: zone.value, label: zone.label }));
  const isListed = TIMEZONES.some((zone) => zone.value === current);
  return isListed ? choices : [{ value: current, label: current }, ...choices];
}

type ProfileFormProps = {
  user: User;
};

export function ProfileForm({ user }: ProfileFormProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [timezone, setTimezone] = useState(user.timezone);
  const { saveProfile, isSaving } = useSaveProfile();

  function handleSave() {
    saveProfile({ name: name.trim(), email: email.trim(), timezone }, "প্রোফাইল সেভ হলো ✅");
  }

  return (
    <>
      <TextField label="Name" value={name} onChangeText={setName} autoComplete="name" />
      <TextField
        label="Email"
        value={email}
        onChangeText={setEmail}
        autoComplete="email"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <ChoiceChips label="Timezone" choices={getTimezoneChoices(user.timezone)} value={timezone} onChange={setTimezone} />
      <Button
        title="Save profile"
        loadingTitle="Saving"
        isLoading={isSaving}
        disabled={!name.trim() || !email.trim()}
        onPress={handleSave}
      />
    </>
  );
}
