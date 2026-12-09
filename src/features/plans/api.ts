import { apiRequest } from "@/lib/api-client";
import type {
  CreatePlanInput,
  MilestoneInput,
  Plan,
  PlanLog,
  PlanLogKind,
  PlanTask,
  PlanTaskStatus,
  UpdateMilestoneInput,
  UpdatePlanInput,
} from "./types";

type Ok = { ok: true };

export async function getPlans() {
  const data = await apiRequest<{ plans: Plan[] }>("/api/v1/plans");
  return data.plans;
}

export async function getPlan(planId: string) {
  const data = await apiRequest<{ plan: Plan }>(`/api/v1/plans/${planId}`);
  return data.plan;
}

export async function createPlan(input: CreatePlanInput) {
  const data = await apiRequest<{ plan: Plan }>("/api/v1/plans", { method: "POST", body: input });
  return data.plan;
}

export function updatePlan(planId: string, input: UpdatePlanInput) {
  return apiRequest<{ plan: Plan }>(`/api/v1/plans/${planId}`, { method: "PATCH", body: input });
}

export function deletePlan(planId: string) {
  return apiRequest<Ok>(`/api/v1/plans/${planId}`, { method: "DELETE" });
}

export function addMilestone(planId: string, input: MilestoneInput) {
  return apiRequest<{ plan: Plan }>(`/api/v1/plans/${planId}/milestones`, { method: "POST", body: input });
}

export function updateMilestone(milestoneId: string, input: UpdateMilestoneInput) {
  return apiRequest<Ok>(`/api/v1/plan-milestones/${milestoneId}`, { method: "PATCH", body: input });
}

export function deleteMilestone(milestoneId: string) {
  return apiRequest<Ok>(`/api/v1/plan-milestones/${milestoneId}`, { method: "DELETE" });
}

export function addTasks(milestoneId: string, tasks: string[]) {
  return apiRequest<{ tasks: PlanTask[] }>(`/api/v1/plan-milestones/${milestoneId}/tasks`, {
    method: "POST",
    body: { tasks },
  });
}

export function updateTaskStatus(taskId: string, status: PlanTaskStatus) {
  return apiRequest<{ task: PlanTask }>(`/api/v1/plan-tasks/${taskId}`, { method: "PATCH", body: { status } });
}

export function deleteTask(taskId: string) {
  return apiRequest<Ok>(`/api/v1/plan-tasks/${taskId}`, { method: "DELETE" });
}

export function addLog(planId: string, kind: PlanLogKind, text: string) {
  return apiRequest<{ log: PlanLog }>(`/api/v1/plans/${planId}/logs`, { method: "POST", body: { kind, text } });
}

export function deleteLog(logId: string) {
  return apiRequest<Ok>(`/api/v1/plan-logs/${logId}`, { method: "DELETE" });
}
