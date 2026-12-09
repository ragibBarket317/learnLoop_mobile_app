import { router } from "expo-router";
import { useState } from "react";

import { ScreenScrollView } from "@/components/shared/screen-scroll-view";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { importCourse } from "../../api";
import { parseOutline } from "../../lib/parse-outline";
import { CourseDetailsFields, emptyCourseDetails } from "./course-details-fields";
import { OutlineInput } from "./outline-input";
import { OutlinePreview } from "./outline-preview";

type SavingAs = "course" | "draft" | null;

export function NewCourseScreen() {
  const toast = useToast();
  const [details, setDetails] = useState(emptyCourseDetails);
  const [outline, setOutline] = useState("");
  const [savingAs, setSavingAs] = useState<SavingAs>(null);

  const modules = parseOutline(outline);
  const canSave = details.title.trim() !== "" && modules.length > 0 && savingAs === null;

  async function saveCourse(asDraft: boolean) {
    if (!canSave) return;
    setSavingAs(asDraft ? "draft" : "course");

    try {
      // Empty optional fields are left out; the server checks the rest.
      const course = await importCourse({
        title: details.title.trim(),
        sourceUrl: details.sourceUrl.trim() || undefined,
        startDate: details.startDate || undefined,
        targetEndDate: details.targetEndDate || undefined,
        asDraft,
        modules,
      });

      if (asDraft) {
        toast.success("খসড়া সেভ হলো 📝", `শুরু না করা পর্যন্ত ${course.title} খসড়াতেই থাকবে।`);
      } else {
        toast.success("কোর্স যোগ হলো! 🎉", `${course.title} রেডি, ${course.modules.length}টা মডিউল নিয়ে।`);
      }
      router.replace({ pathname: "/courses/[courseId]", params: { courseId: course.id } });
    } catch (error) {
      toast.error(error);
      setSavingAs(null);
    }
  }

  return (
    <ScreenScrollView>
      <CourseDetailsFields value={details} onChange={setDetails} />
      <OutlineInput value={outline} onChange={setOutline} />
      <OutlinePreview modules={modules} />
      <Button
        title="Save course"
        loadingTitle="Saving"
        isLoading={savingAs === "course"}
        disabled={!canSave}
        onPress={() => saveCourse(false)}
      />
      <Button
        title="Save as draft"
        variant="outline"
        loadingTitle="Saving"
        isLoading={savingAs === "draft"}
        disabled={!canSave}
        onPress={() => saveCourse(true)}
      />
    </ScreenScrollView>
  );
}
