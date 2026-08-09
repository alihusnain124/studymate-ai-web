import { z } from "zod";

export const inviteStudentSchema = z.object({
  email: z.string().trim().min(1, "Email is required").pipe(z.email("Enter a valid email")),
});
export type InviteStudentInput = z.infer<typeof inviteStudentSchema>;
