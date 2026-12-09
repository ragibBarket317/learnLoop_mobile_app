import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text } from "react-native";

import { ScreenScrollView } from "@/components/shared/screen-scroll-view";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TextAreaField } from "@/components/ui/text-area-field";
import { colors, fontSize } from "@/config/theme";
import { useToast } from "@/hooks/use-toast";
import { createPlan } from "../../api";
import { parsePlanOutline } from "../../lib/parse-plan-outline";
import { emptyPlanDetails, PlanDetailsFields } from "./plan-details-fields";
import { PlanOutlinePreview } from "./plan-outline-preview";

const OUTLINE_PLACEHOLDER = `# Phase 0 — Backend foundation (by 2027-01-15)
- PostgreSQL: JOIN, GROUP BY, index, transaction
- Docker + docker-compose
Gate: ERP schema and 10 report queries

# Phase 1 — Python for AI (by 2027-02-15)
- FastAPI + Pydantic
Gate: FastAPI CRUD with Postgres in Docker`;

export function NewPlanScreen() {
  const toast = useToast();
  const [details, setDetails] = useState(emptyPlanDetails);
  const [outline, setOutline] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const milestones = parsePlanOutline(outline);
  const canSave = details.title.trim() !== "" && milestones.length > 0 && !isSaving;

  async function handleSave() {
    if (!canSave) return;
    setIsSaving(true);

    try {
      // Empty optional fields are left out; the server checks the rest.
      const plan = await createPlan({
        title: details.title.trim(),
        goal: details.goal.trim(),
        context: details.context.trim(),
        startDate: details.startDate || undefined,
        targetDate: details.targetDate || undefined,
        weeklyHours: details.weeklyHours ? Number(details.weeklyHours) : null,
        milestones,
      });

      toast.success("প্ল্যান সেভ হলো! 🗺️", `${plan.milestones.length}টা মাইলস্টোন ট্র্যাক করার জন্য রেডি।`);
      router.replace({ pathname: "/plans/[planId]", params: { planId: plan.id } });
    } catch (error) {
      toast.error(error);
      setIsSaving(false);
    }
  }

  return (
    <ScreenScrollView>
      <PlanDetailsFields value={details} onChange={setDetails} />
      <Card>
        <TextAreaField
          label="Milestones and tasks"
          value={outline}
          onChangeText={setOutline}
          placeholder={OUTLINE_PLACEHOLDER}
          minHeight={240}
          autoCapitalize="none"
        />
        <Text style={styles.help}>
          মাইলস্টোন শুরু করো # নাম দিয়ে (ডেডলাইন দিতে (by 2027-01-15) যোগ করো), প্রতিটা কাজ আলাদা লাইনে লেখো, আর সামনে
          এগোনোর শর্ত লেখো Gate: ... দিয়ে।
        </Text>
      </Card>
      <PlanOutlinePreview milestones={milestones} />
      <Button title="Save plan" loadingTitle="Saving" isLoading={isSaving} disabled={!canSave} onPress={handleSave} />
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  help: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
