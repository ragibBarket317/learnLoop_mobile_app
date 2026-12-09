import { apiRequest } from "@/lib/api-client";
import type { User } from "@/features/user/types";
import type { AuthResponse, LoginInput, SignupInput } from "./types";

export function loginRequest(input: LoginInput) {
  return apiRequest<AuthResponse>("/api/v1/auth/login", { method: "POST", body: input, skipAuth: true });
}

export function signupRequest(input: SignupInput) {
  return apiRequest<AuthResponse>("/api/v1/auth/signup", { method: "POST", body: input, skipAuth: true });
}

export function forgotPasswordRequest(email: string) {
  return apiRequest<{ ok: true }>("/api/v1/auth/forgot-password", {
    method: "POST",
    body: { email },
    skipAuth: true,
  });
}

/** Signs out on every device: the server bumps `tokenVersion`, so all old tokens stop working. */
export function logoutEverywhereRequest() {
  return apiRequest<{ ok: true }>("/api/v1/auth/logout-all", { method: "POST" });
}

export async function getMe() {
  const data = await apiRequest<{ user: User }>("/api/v1/me");
  return data.user;
}

/** Sets a new password with the token from the reset email. */
export function resetPasswordRequest(token: string, password: string) {
  return apiRequest<{ ok: true }>("/api/v1/auth/reset-password", {
    method: "POST",
    body: { token, password },
    skipAuth: true,
  });
}
