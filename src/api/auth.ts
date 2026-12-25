import type { CurrentUser, LoginPayload, RegisterPayload } from "@/types/user";

import { apiClient } from "./clients";

export async function login(payload: LoginPayload): Promise<void> {
  await apiClient.post("/auth/login", payload);
}

export async function register(payload: RegisterPayload): Promise<void> {
  await apiClient.post("/auth/register", payload);
}

export async function logout(): Promise<void> {
  await apiClient.post("/auth/logout");
}

export async function getCurrentUser(): Promise<CurrentUser> {
  const { data } = await apiClient.get<CurrentUser>("/auth/me");
  return data;
}

export async function resendVerification(): Promise<void> {
  await apiClient.post("/auth/resend-verification");
}

/** Seconds until another verification email can be sent. */
export async function getVerificationCooldown(): Promise<number> {
  const { data } = await apiClient.get<number>("/auth/verification-cooldown");
  return data;
}

export async function confirmEmail(verificationToken: string): Promise<void> {
  await apiClient.post("/auth/confirm-email", { verificationToken });
}

export async function forgotPassword(email: string): Promise<void> {
  await apiClient.post("/auth/forgot-password", { email });
}

export async function resetPassword(
  verificationToken: string,
  newPassword: string,
): Promise<void> {
  await apiClient.post("/auth/reset-password", {
    verificationToken,
    newPassword,
  });
}

/** Comes back to the feed; the API sends people to its `Client:Url`. */
export const GOOGLE_LOGIN_URL = "/api/auth/login/google";
