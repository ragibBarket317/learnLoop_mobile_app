import type { NotificationPreferences, User } from "@/features/user/types";
import { apiRequest } from "@/lib/api-client";

type Ok = { ok: true };

export type UpdateProfileInput = {
  name?: string;
  email?: string;
  timezone?: string;
  dailyGoal?: number;
  motivation?: string;
  teachingStyle?: string;
  notifications?: Partial<NotificationPreferences>;
};

/** Saves only the fields that are sent and returns the updated user. */
export async function updateProfile(input: UpdateProfileInput) {
  const data = await apiRequest<{ user: User }>("/api/v1/me", { method: "PATCH", body: input });
  return data.user;
}

export function changePassword(currentPassword: string, newPassword: string) {
  return apiRequest<Ok>("/api/v1/me/password", { method: "POST", body: { currentPassword, newPassword } });
}

/** The token is returned only once; the server keeps just its hash. */
export function createClaudeToken() {
  return apiRequest<{ token: string }>("/api/v1/me/mcp-token", { method: "POST" });
}

export function disconnectClaude() {
  return apiRequest<Ok>("/api/v1/me/mcp-token", { method: "DELETE" });
}

export type CloudinaryInput = { cloudName: string; apiKey: string; apiSecret: string };

export function saveCloudinary(input: CloudinaryInput) {
  return apiRequest<Ok>("/api/v1/me/cloudinary", { method: "POST", body: input });
}

export function testCloudinary() {
  return apiRequest<Ok>("/api/v1/me/cloudinary/test", { method: "POST" });
}

export function removeCloudinary() {
  return apiRequest<Ok>("/api/v1/me/cloudinary", { method: "DELETE" });
}

export function saveResendSettings(apiKey: string, from: string) {
  return apiRequest<Ok>("/api/v1/me/email", { method: "POST", body: { apiKey, from } });
}

export function sendTestEmail() {
  return apiRequest<Ok>("/api/v1/me/email/test", { method: "POST" });
}

export function removeResendSettings() {
  return apiRequest<Ok>("/api/v1/me/email", { method: "DELETE" });
}
