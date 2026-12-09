// The same limits as PLAN_LIMITS in the web app's features/plans/schemas.ts.
export const PLAN_LIMITS = {
  titleLength: 300,
  goalLength: 1000,
  contextLength: 20000,
  gateLength: 1000,
  logLength: 5000,
  milestonesPerPlan: 100,
  tasksPerMilestone: 200,
} as const;
