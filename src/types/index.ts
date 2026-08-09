export enum UserRole {
  STUDENT = "student",
  CONSULTANT = "consultant",
  ADMIN = "admin",
}

export enum DegreeLevel {
  BACHELORS = "bachelors",
  MASTERS = "masters",
  PHD = "phd",
  DIPLOMA = "diploma",
}

export enum IntakeTerm {
  SPRING = "spring",
  SUMMER = "summer",
  FALL = "fall",
  WINTER = "winter",
}

export enum ApplicationStatus {
  DRAFT = "draft",
  IN_PROGRESS = "in_progress",
  DOCUMENT_REVIEW = "document_review",
  READY = "ready",
  SUBMITTED = "submitted",
  COMPLETED = "completed",
}

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  isEmailVerified: boolean;
}

export interface Country {
  id: string;
  name: string;
  code: string;
  flagEmoji: string;
  visaAuthority: string | null;
  active: boolean;
}

export interface University {
  id: string;
  name: string;
  countryId: string;
  city: string | null;
  website: string | null;
  active: boolean;
}

export interface Program {
  id: string;
  name: string;
  universityId: string;
  degreeLevel: DegreeLevel;
  durationMonths: number | null;
  active: boolean;
}

export interface Application {
  id: string;
  studentId: string;
  consultantId: string | null;
  countryId: string;
  universityId: string;
  programId: string;
  degreeLevel: DegreeLevel;
  intakeTerm: IntakeTerm;
  intakeYear: number;
  status: ApplicationStatus;
  readinessPercentage: number;
  createdAt: string;
  updatedAt: string;
  country?: Country;
  university?: University;
  program?: Program;
  // Shape returned by relations: ["consultant", "consultant.user"] —
  // distinct from the flattened ConsultantProfile list-DTO shape below.
  consultant?: { id: string; user?: { fullName: string } } | null;
  student?: { id: string; userId: string; user?: { fullName: string; email: string } };
}

export interface ConsultantProfile {
  id: string;
  fullName: string;
  title: string;
  bio: string | null;
  rating: number | null;
  isAvailable: boolean;
  isActive?: boolean;
  countries: Country[];
  studentsCount: number;
}

export interface MyStudent {
  studentId: string;
  fullName: string;
  email: string;
  applications: Application[];
}

export enum InvitationStatus {
  PENDING = "pending",
  ACCEPTED = "accepted",
  EXPIRED = "expired",
}

export interface Invitation {
  id: string;
  email: string;
  consultantId: string;
  status: InvitationStatus;
  expiresAt: string;
  createdAt: string;
}

export interface InvitationLookup {
  email: string;
  consultantId: string;
  consultantName: string;
  status: InvitationStatus;
  expired: boolean;
  existingAccount: boolean;
}

export const DEGREE_LEVEL_LABELS: Record<DegreeLevel, string> = {
  [DegreeLevel.BACHELORS]: "Bachelor's",
  [DegreeLevel.MASTERS]: "Master's",
  [DegreeLevel.PHD]: "PhD",
  [DegreeLevel.DIPLOMA]: "Diploma",
};

export const INTAKE_TERM_LABELS: Record<IntakeTerm, string> = {
  [IntakeTerm.SPRING]: "Spring",
  [IntakeTerm.SUMMER]: "Summer",
  [IntakeTerm.FALL]: "Fall",
  [IntakeTerm.WINTER]: "Winter",
};

export const APPLICATION_STATUS_LABELS: Record<ApplicationStatus, string> = {
  [ApplicationStatus.DRAFT]: "Draft",
  [ApplicationStatus.IN_PROGRESS]: "In Progress",
  [ApplicationStatus.DOCUMENT_REVIEW]: "Document Review",
  [ApplicationStatus.READY]: "Ready",
  [ApplicationStatus.SUBMITTED]: "Submitted",
  [ApplicationStatus.COMPLETED]: "Completed",
};
