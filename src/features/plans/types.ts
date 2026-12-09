// Same shapes as the web app's features/plans/types.ts.

/** A plan is a long-term goal (a career switch, a roadmap) split into milestones and tasks. */
export type PlanStatus = "active" | "paused" | "completed" | "archived";

export type PlanTaskStatus = "todo" | "doing" | "done";

export type PlanLogKind = "decision" | "update" | "checkin" | "note";

export type PlanTask = {
  id: string;
  title: string;
  status: PlanTaskStatus;
  completedAt?: string;
};

export type PlanMilestone = {
  id: string;
  title: string;
  /** What must be true before moving to the next milestone. */
  gate?: string;
  targetDate?: string;
  completedAt?: string;
  tasks: PlanTask[];
};

export type PlanLog = {
  id: string;
  kind: PlanLogKind;
  text: string;
  createdAt: string;
};

export type Plan = {
  id: string;
  title: string;
  goal: string;
  context: string;
  status: PlanStatus;
  startDate: string;
  targetDate?: string;
  weeklyHours?: number;
  milestones: PlanMilestone[];
  logs: PlanLog[];
  updatedAt: string;
};

/** One milestone when creating a plan or adding a milestone. */
export type MilestoneInput = {
  title: string;
  gate?: string;
  targetDate?: string;
  tasks: string[];
};

export type CreatePlanInput = {
  title: string;
  goal: string;
  context: string;
  startDate?: string;
  targetDate?: string;
  weeklyHours?: number | null;
  milestones: MilestoneInput[];
};

export type UpdatePlanInput = {
  title?: string;
  goal?: string;
  context?: string;
  status?: PlanStatus;
  targetDate?: string | null;
  weeklyHours?: number | null;
};

export type UpdateMilestoneInput = {
  title?: string;
  gate?: string;
  targetDate?: string | null;
  done?: boolean;
};
