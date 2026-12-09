import { StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { IconButton } from "@/components/ui/icon-button";
import { colors, fontSize, spacing } from "@/config/theme";
import { useAction } from "@/hooks/use-action";
import { confirm } from "@/lib/confirm";
import { addLesson, deleteLesson, deleteModule, renameLesson, renameModule } from "../../api";
import type { CourseModule } from "../../types";
import { AddLessonsInput } from "./add-lessons-input";
import { EditableTitle } from "./editable-title";

type ModuleEditorCardProps = {
  courseModule: CourseModule;
  moduleNumber: number;
  onChanged: () => void;
};

/** One module in edit mode: rename or delete it and its lessons, or add lessons. */
export function ModuleEditorCard({ courseModule, moduleNumber, onChanged }: ModuleEditorCardProps) {
  const { run, isRunning } = useAction(onChanged);

  async function handleDeleteModule() {
    const agreed = await confirm({
      title: `${courseModule.title} মুছে ফেলবে? 😱`,
      message: `এই মডিউল আর এর ${courseModule.lessons.length}টা লেসন, নোটসহ মুছে যাবে। একবার মুছলে আর ফেরত আসবে না।`,
      confirmText: "Yes, delete",
    });
    if (agreed) run(() => deleteModule(courseModule.id), "মডিউল মুছে গেছে 🗑️");
  }

  // Lessons are added one by one, in order, so they keep the order they were typed in.
  function addLessons(titles: string[]) {
    return run(async () => {
      for (const title of titles) {
        await addLesson(courseModule.id, title);
      }
    });
  }

  return (
    <Card>
      <View style={styles.row}>
        <Text style={styles.number}>{moduleNumber}</Text>
        <EditableTitle
          value={courseModule.title}
          label={`Module ${moduleNumber} title`}
          isBold
          onSave={(title) => run(() => renameModule(courseModule.id, title))}
        />
        <IconButton icon="trash-outline" label={`Delete module ${courseModule.title}`} onPress={handleDeleteModule} />
      </View>

      {courseModule.lessons.map((lesson, index) => (
        <View key={lesson.id} style={[styles.row, styles.lessonRow]}>
          <Text style={styles.lessonNumber}>{index + 1}</Text>
          <EditableTitle
            value={lesson.title}
            label={`Lesson ${index + 1} title`}
            onSave={(title) => run(() => renameLesson(lesson.id, title))}
          />
          <IconButton
            icon="close"
            label={`Delete lesson ${lesson.title}`}
            onPress={() => run(() => deleteLesson(lesson.id), "লেসন মুছে গেছে 🗑️")}
          />
        </View>
      ))}

      <View style={styles.lessonRow}>
        <AddLessonsInput isSaving={isRunning} onAdd={addLessons} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  lessonRow: {
    paddingLeft: spacing.lg,
  },
  number: {
    width: 24,
    fontSize: fontSize.md,
    fontWeight: "800",
    color: colors.primary,
  },
  lessonNumber: {
    width: 20,
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    textAlign: "right",
  },
});
