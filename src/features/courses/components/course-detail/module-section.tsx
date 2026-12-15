import { StyleSheet } from "react-native";

import { Card } from "@/components/ui/card";
import { colors } from "@/config/theme";
import { useExpanded } from "@/hooks/use-expanded";
import type { CourseModule, Lesson } from "../../types";
import { LessonRow } from "./lesson-row";
import { ModuleHeader } from "./module-header";

type ModuleSectionProps = {
  courseModule: CourseModule;
  moduleNumber: number;
  /** The module with the next lesson: shown open and outlined. */
  isCurrent: boolean;
  /** Shown when the module has no deadline of its own. */
  predictedDate?: string;
  savingLessonId: string | null;
  onToggleLesson: (lesson: Lesson) => void;
  onChanged: () => void;
};

/** A module that opens and closes. Only the current one starts open, to keep the screen short. */
export function ModuleSection({
  courseModule,
  moduleNumber,
  isCurrent,
  predictedDate,
  savingLessonId,
  onToggleLesson,
  onChanged,
}: ModuleSectionProps) {
  const { isExpanded, toggle } = useExpanded(isCurrent);

  return (
    <Card style={isCurrent ? styles.currentCard : undefined}>
      <ModuleHeader
        courseModule={courseModule}
        moduleNumber={moduleNumber}
        predictedDate={predictedDate}
        isCurrent={isCurrent}
        isExpanded={isExpanded}
        onToggle={toggle}
      />

      {isExpanded
        ? courseModule.lessons.map((lesson) => (
            <LessonRow
              key={lesson.id}
              lesson={lesson}
              isSaving={savingLessonId === lesson.id}
              onToggle={onToggleLesson}
              onNotesSaved={onChanged}
              onFilesChanged={onChanged}
            />
          ))
        : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  currentCard: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
});
