import { z } from "zod";
import { DegreeLevel, IntakeTerm } from "@/types";

export const createApplicationSchema = z.object({
  consultantId: z.string().optional(),
  countryId: z.string().min(1, "Choose a country"),
  universityId: z.string().min(1, "Choose a university"),
  programId: z.string().min(1, "Choose a program"),
  degreeLevel: z.enum(DegreeLevel, { error: "Choose a degree level" }),
  intakeTerm: z.enum(IntakeTerm, { error: "Choose an intake term" }),
  intakeYear: z.number().int().min(new Date().getFullYear(), "Choose a valid intake year"),
});
export type CreateApplicationInput = z.infer<typeof createApplicationSchema>;
