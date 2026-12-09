// The same limits as OUTLINE_LIMITS in the web app's features/courses/schemas.ts.
export const OUTLINE_LIMITS = {
  titleLength: 300,
  modulesPerCourse: 300,
  lessonsPerModule: 1000,
} as const;
