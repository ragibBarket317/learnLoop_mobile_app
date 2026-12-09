import { router } from "expo-router";
import { useState } from "react";

import { EmptyState } from "@/components/shared/empty-state";
import { ErrorView } from "@/components/shared/error-view";
import { LoadingView } from "@/components/shared/loading-view";
import { ScreenScrollView } from "@/components/shared/screen-scroll-view";
import { Button } from "@/components/ui/button";
import { useApiQuery } from "@/hooks/use-api-query";
import { getCourses } from "../../api";
import { CourseListItem } from "./course-list-item";
import { CourseStatusFilter, type StatusFilter } from "./course-status-filter";

export function CourseListScreen() {
  const { data: courses, error, isLoading, isRefreshing, refresh } = useApiQuery(getCourses);
  const [filter, setFilter] = useState<StatusFilter>("all");

  if (isLoading) return <LoadingView />;
  if (!courses) return <ErrorView message={error ?? ""} onRetry={refresh} />;

  const visibleCourses = filter === "all" ? courses : courses.filter((course) => course.status === filter);

  return (
    <ScreenScrollView isRefreshing={isRefreshing} onRefresh={refresh}>
      <Button title="Add course" onPress={() => router.push("/courses/new")} />
      <CourseStatusFilter courses={courses} value={filter} onChange={setFilter} />

      {visibleCourses.length === 0 ? (
        <EmptyState
          title="এখানে এখনো একটাও কোর্স নেই 🦗"
          description="কোর্সের আউটলাইন পেস্ট করো, আমরা সেটাকে মডিউল আর লেসনে ভাগ করে দেব। উপরের Add course চাপো।"
        />
      ) : null}

      {visibleCourses.map((course) => (
        <CourseListItem key={course.id} course={course} />
      ))}
    </ScreenScrollView>
  );
}
