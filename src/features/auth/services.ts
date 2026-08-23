import { apiClient } from "@/lib/axios";
import type { AuthUser } from "@/types";

export interface RegisterPayload {
  email: string;
  password: string;
  fullName: string;
  role: "student" | "consultant";
  invitationToken?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginChallengeResponse {
  message: string;
  email: string;
}

export interface SessionResponse {
  user: AuthUser;
}

export const authApi = {
  // Credentials only — the profile picture and personal details are collected
  // in onboarding, once the account exists.
  register: (payload: RegisterPayload) => apiClient.post<AuthUser>("/auth/register", payload),
  /** Step 1: password check — server emails a 6-digit code. */
  login: (payload: LoginPayload) =>
    apiClient.post<LoginChallengeResponse>("/auth/login", payload),
  /** Step 2: verifying the code establishes the session (cookies set). */
  verifyLoginOtp: (email: string, code: string) =>
    apiClient.post<SessionResponse>("/auth/verify-login-otp", { email, code }),
  resendLoginOtp: (email: string) =>
    apiClient.post<{ message: string }>("/auth/resend-login-otp", { email }),
  logout: () => apiClient.post<{ message: string }>("/auth/logout"),
  refresh: () => apiClient.post<SessionResponse>("/auth/refresh"),
  profile: () => apiClient.get<AuthUser>("/auth/profile"),
  forgotPassword: (email: string) =>
    apiClient.post<{ message: string }>("/auth/forgot-password", { email }),
  resetPassword: (token: string, newPassword: string) =>
    apiClient.post<{ message: string }>("/auth/reset-password", { token, newPassword }),
  verifyEmail: (token: string) => apiClient.post<{ message: string }>("/auth/verify-email", { token }),
};
