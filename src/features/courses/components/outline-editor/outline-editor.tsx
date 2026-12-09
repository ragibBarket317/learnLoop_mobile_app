import type { Course } from "../../types";
import { AddModulesForm } from "./add-modules-form";
import { ModuleEditorCard } from "./module-editor-card";

type OutlineEditorProps = {
  course: Course;
  onChanged: () => void;
};

/** Rename, add and delete the modules and lessons of a course. */
export function OutlineEditor({ course, onChanged }: OutlineEditorProps) {
  return (
    <>
      {course.modules.map((courseModule, index) => (
        <ModuleEditorCard
          key={courseModule.id}
          courseModule={courseModule}
          moduleNumber={index + 1}
          onChanged={onChanged}
        />
      ))}
      <AddModulesForm courseId={course.id} onChanged={onChanged} />
    </>
  );
}
