import { z } from "zod";

const email = z.string().trim().min(1, "Email is required").pipe(z.email("Enter a valid email"));

export const loginSchema = z.object({
  email,
  password: z.string().min(8, "Password must be at least 8 characters"),
});
export type LoginInput = z.infer<typeof loginSchema>;

export const otpSchema = z.object({
  code: z.string().regex(/^\d{6}$/, "Enter the 6-digit code"),
});
export type OtpInput = z.infer<typeof otpSchema>;

export const registerSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required"),
  email,
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["student", "consultant"]),
  invitationToken: z.string().optional(),
});
export type RegisterInput = z.infer<typeof registerSchema>;

export const forgotPasswordSchema = z.object({
  email,
});
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z.object({
  newPassword: z.string().min(8, "Password must be at least 8 characters"),
});
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
