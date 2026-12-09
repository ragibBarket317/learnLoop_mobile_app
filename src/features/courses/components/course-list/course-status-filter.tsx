import { ChoiceChips } from "@/components/ui/choice-chips";
import type { Course, CourseStatus } from "../../types";

export type StatusFilter = "all" | CourseStatus;

const filters: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "paused", label: "Paused" },
  { value: "completed", label: "Completed" },
  { value: "draft", label: "Drafts" },
];

function countCourses(courses: Course[], filter: StatusFilter) {
  if (filter === "all") return courses.length;
  return courses.filter((course) => course.status === filter).length;
}

type CourseStatusFilterProps = {
  courses: Course[];
  value: StatusFilter;
  onChange: (value: StatusFilter) => void;
};

/** "All 5", "Active 2", ...: each label shows how many courses it holds. */
export function CourseStatusFilter({ courses, value, onChange }: CourseStatusFilterProps) {
  const choices = filters.map((filter) => ({
    value: filter.value,
    label: `${filter.label} ${countCourses(courses, filter.value)}`,
  }));

  return <ChoiceChips label="Course status" choices={choices} value={value} onChange={onChange} />;
}
