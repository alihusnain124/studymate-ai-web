import { z } from "zod";
import { Gender, MaritalStatus } from "@/types";

/** 13 digits, with or without the conventional 5-7-1 dashes. Mirrors the API. */
export const CNIC_PATTERN = /^\d{5}-?\d{7}-?\d$/;

const name = (label: string) =>
  z.string().trim().min(1, `${label} is required`).max(150, `${label} is too long`);

const cnic = z
  .string()
  .trim()
  .regex(CNIC_PATTERN, "CNIC must be 13 digits, e.g. 35202-1234567-1");

const phone = z.string().trim().min(6, "Enter a valid phone number").max(30);
const dateOfBirth = z.string().trim().min(1, "Date of birth is required");

/**
 * Personal details, collected in onboarding rather than at sign-up. Optional
 * fields are stripped before parsing, so "" never reaches the API.
 */
export const studentProfileSchema = z.object({
  fullName: name("Full name"),
  fatherName: name("Father's name"),
  motherName: z.string().trim().max(150).optional(),
  gender: z.enum(Gender).optional(),
  maritalStatus: z.enum(MaritalStatus).optional(),
  dateOfBirth,
  phone,
  nationality: z.string().trim().max(100).optional(),
  cnic,
  passportNumber: z.string().trim().max(30).optional(),
  passportExpiry: z.string().trim().optional(),
  address: z.string().trim().max(500).optional(),
  city: z.string().trim().max(100).optional(),
  highestQualification: z.string().trim().max(150).optional(),
  emergencyContactName: z.string().trim().max(150).optional(),
  emergencyContactPhone: z.string().trim().max(30).optional(),
});
export type StudentProfileInput = z.infer<typeof studentProfileSchema>;

/** The consultant equivalent — same identity fields, plus what students see. */
export const consultantProfileSchema = z.object({
  fullName: name("Full name"),
  fatherName: name("Father's name"),
  gender: z.enum(Gender).optional(),
  dateOfBirth,
  phone,
  nationality: z.string().trim().max(100).optional(),
  cnic,
  passportNumber: z.string().trim().max(30).optional(),
  agencyName: z.string().trim().max(255).optional(),
  title: z.string().trim().max(255).optional(),
  bio: z.string().trim().max(1000, "Keep your bio under 1000 characters").optional(),
  licenseNumber: z.string().trim().max(60).optional(),
  yearsOfExperience: z
    .number()
    .int("Years of experience must be a whole number")
    .min(0)
    .max(60, "That looks too high")
    .optional(),
  officeAddress: z.string().trim().max(500).optional(),
  city: z.string().trim().max(100).optional(),
  websiteUrl: z.string().trim().max(255).optional(),
  countryIds: z.array(z.uuid()).optional(),
});
export type ConsultantProfileInput = z.infer<typeof consultantProfileSchema>;

/** Only the identity half — used to gate the onboarding step's Next button. */
export const identityStepSchema = z.object({ cnic });
