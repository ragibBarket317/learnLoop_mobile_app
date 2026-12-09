import { useLocalSearchParams } from "expo-router";

import { CourseDetailScreen } from "@/features/courses/components/course-detail/course-detail-screen";

export default function CourseDetailPage() {
  const { courseId } = useLocalSearchParams<{ courseId: string }>();

  return <CourseDetailScreen courseId={courseId} />;
}
