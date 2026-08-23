import type { Gender, MaritalStatus } from "@/types";
import type {
  ConsultantProfileInput,
  StudentProfileInput,
} from "@/lib/validation/profile.schema";

/**
 * One flat form model for both roles — each onboarding step renders its own
 * slice of it, and the payload builders below drop whatever the role doesn't
 * use. Every field is a string so inputs stay controlled.
 */
export interface PersonalForm {
  fullName: string;
  fatherName: string;
  motherName: string;
  gender: string;
  maritalStatus: string;
  dateOfBirth: string;
  phone: string;
  nationality: string;
  cnic: string;
  passportNumber: string;
  passportExpiry: string;
  address: string;
  city: string;
  highestQualification: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  // Consultant-only
  agencyName: string;
  title: string;
  bio: string;
  licenseNumber: string;
  yearsOfExperience: string;
  officeAddress: string;
  websiteUrl: string;
}

export const EMPTY_PERSONAL_FORM: PersonalForm = {
  fullName: "",
  fatherName: "",
  motherName: "",
  gender: "",
  maritalStatus: "",
  dateOfBirth: "",
  phone: "",
  nationality: "",
  cnic: "",
  passportNumber: "",
  passportExpiry: "",
  address: "",
  city: "",
  highestQualification: "",
  emergencyContactName: "",
  emergencyContactPhone: "",
  agencyName: "",
  title: "",
  bio: "",
  licenseNumber: "",
  yearsOfExperience: "",
  officeAddress: "",
  websiteUrl: "",
};

/** Blank optional fields are dropped rather than sent as "". */
const text = (value: string) => (value.trim() === "" ? undefined : value.trim());

export function toStudentPayload(form: PersonalForm): StudentProfileInput {
  return {
    fullName: form.fullName.trim(),
    fatherName: form.fatherName.trim(),
    motherName: text(form.motherName),
    gender: text(form.gender) as Gender | undefined,
    maritalStatus: text(form.maritalStatus) as MaritalStatus | undefined,
    dateOfBirth: form.dateOfBirth,
    phone: form.phone.trim(),
    nationality: text(form.nationality),
    cnic: form.cnic.trim(),
    passportNumber: text(form.passportNumber),
    passportExpiry: text(form.passportExpiry),
    address: text(form.address),
    city: text(form.city),
    highestQualification: text(form.highestQualification),
    emergencyContactName: text(form.emergencyContactName),
    emergencyContactPhone: text(form.emergencyContactPhone),
  };
}

export function toConsultantPayload(
  form: PersonalForm,
  countryIds: string[],
): ConsultantProfileInput {
  return {
    fullName: form.fullName.trim(),
    fatherName: form.fatherName.trim(),
    gender: text(form.gender) as Gender | undefined,
    dateOfBirth: form.dateOfBirth,
    phone: form.phone.trim(),
    nationality: text(form.nationality),
    cnic: form.cnic.trim(),
    passportNumber: text(form.passportNumber),
    agencyName: text(form.agencyName),
    title: text(form.title),
    bio: text(form.bio),
    licenseNumber: text(form.licenseNumber),
    yearsOfExperience:
      form.yearsOfExperience.trim() === "" ? undefined : Number(form.yearsOfExperience),
    officeAddress: text(form.officeAddress),
    city: text(form.city),
    websiteUrl: text(form.websiteUrl),
    countryIds: countryIds.length > 0 ? countryIds : undefined,
  };
}
