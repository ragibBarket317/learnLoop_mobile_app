import { apiRequest } from "@/lib/api-client";
import type { UploadedFile } from "@/lib/cloudinary-upload";
import type { ParsedModule } from "./lib/parse-outline";
import type { CompleteLessonResult, Course, ImportCourseInput, UpdateCourseInput } from "./types";

type Ok = { ok: true };

export async function getCourses() {
  const data = await apiRequest<{ courses: Course[] }>("/api/v1/courses");
  return data.courses;
}

export async function getCourse(courseId: string) {
  const data = await apiRequest<{ course: Course }>(`/api/v1/courses/${courseId}`);
  return data.course;
}

export async function importCourse(input: ImportCourseInput) {
  const data = await apiRequest<{ course: Course }>("/api/v1/courses", { method: "POST", body: input });
  return data.course;
}

export function updateCourse(courseId: string, input: UpdateCourseInput) {
  return apiRequest<{ course: Course }>(`/api/v1/courses/${courseId}`, { method: "PATCH", body: input });
}

export function deleteCourse(courseId: string) {
  return apiRequest<Ok>(`/api/v1/courses/${courseId}`, { method: "DELETE" });
}

/** Spreads module deadlines between today and the course's target end date. */
export function autoScheduleCourse(courseId: string) {
  return apiRequest<{ course: Course }>(`/api/v1/courses/${courseId}/auto-schedule`, { method: "POST" });
}

/** Marks a lesson done. The answer says how much XP was earned and what was unlocked. */
export function completeLesson(lessonId: string) {
  return apiRequest<CompleteLessonResult>(`/api/v1/lessons/${lessonId}/complete`, { method: "POST" });
}

/** Undo: the lesson is not done any more and its XP is taken back. */
export function uncompleteLesson(lessonId: string) {
  return apiRequest<Ok>(`/api/v1/lessons/${lessonId}/uncomplete`, { method: "POST" });
}

export function saveLessonNotes(lessonId: string, notes: string) {
  return apiRequest<Ok>(`/api/v1/lessons/${lessonId}`, { method: "PATCH", body: { notes } });
}

export function renameLesson(lessonId: string, title: string) {
  return apiRequest<Ok>(`/api/v1/lessons/${lessonId}`, { method: "PATCH", body: { title } });
}

export function deleteLesson(lessonId: string) {
  return apiRequest<Ok>(`/api/v1/lessons/${lessonId}`, { method: "DELETE" });
}

export function addModule(courseId: string, courseModule: ParsedModule) {
  return apiRequest<{ moduleId: string }>(`/api/v1/courses/${courseId}/modules`, {
    method: "POST",
    body: courseModule,
  });
}

export function renameModule(moduleId: string, title: string) {
  return apiRequest<Ok>(`/api/v1/modules/${moduleId}`, { method: "PATCH", body: { title } });
}

export function deleteModule(moduleId: string) {
  return apiRequest<Ok>(`/api/v1/modules/${moduleId}`, { method: "DELETE" });
}

export function addLesson(moduleId: string, title: string) {
  return apiRequest<unknown>(`/api/v1/modules/${moduleId}/lessons`, { method: "POST", body: { title } });
}

/** Keeps a file, already uploaded to Cloudinary, with the lesson for revision. */
export function addLessonFile(lessonId: string, input: UploadedFile) {
  return apiRequest<unknown>(`/api/v1/lessons/${lessonId}/files`, { method: "POST", body: input });
}

/** Deletes the file from the lesson and from Cloudinary. */
export function deleteLessonFile(lessonId: string, fileId: string) {
  return apiRequest<unknown>(`/api/v1/lessons/${lessonId}/files/${fileId}`, { method: "DELETE" });
}
