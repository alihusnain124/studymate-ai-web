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

export enum Gender {
  MALE = "male",
  FEMALE = "female",
  OTHER = "other",
  PREFER_NOT_TO_SAY = "prefer_not_to_say",
}

export const GENDER_LABELS: Record<Gender, string> = {
  [Gender.MALE]: "Male",
  [Gender.FEMALE]: "Female",
  [Gender.OTHER]: "Other",
  [Gender.PREFER_NOT_TO_SAY]: "Prefer not to say",
};

export enum MaritalStatus {
  SINGLE = "single",
  MARRIED = "married",
  OTHER = "other",
}

export const MARITAL_STATUS_LABELS: Record<MaritalStatus, string> = {
  [MaritalStatus.SINGLE]: "Single",
  [MaritalStatus.MARRIED]: "Married",
  [MaritalStatus.OTHER]: "Other",
};

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  isEmailVerified: boolean;
  /** False until the personal-details onboarding step has been submitted. */
  isOnboarded: boolean;
  avatarUrl: string | null;
}

/** The personal details a student fills in during onboarding. */
export interface StudentProfileDetails {
  id: string;
  userId: string;
  phone: string | null;
  dateOfBirth: string | null;
  fatherName: string | null;
  motherName: string | null;
  gender: Gender | null;
  maritalStatus: MaritalStatus | null;
  nationality: string | null;
  cnic: string | null;
  passportNumber: string | null;
  passportExpiry: string | null;
  address: string | null;
  city: string | null;
  highestQualification: string | null;
  emergencyContactName: string | null;
  emergencyContactPhone: string | null;
}

/** The consultant counterpart: personal identity plus practice details. */
export interface ConsultantProfileDetails {
  id: string;
  userId: string;
  agencyName: string | null;
  phone: string | null;
  title: string | null;
  bio: string | null;
  rating: string | null;
  isAvailable: boolean;
  fatherName: string | null;
  gender: Gender | null;
  dateOfBirth: string | null;
  nationality: string | null;
  cnic: string | null;
  passportNumber: string | null;
  officeAddress: string | null;
  city: string | null;
  licenseNumber: string | null;
  yearsOfExperience: number | null;
  websiteUrl: string | null;
  countries?: Country[];
}

export interface MyProfile {
  user: AuthUser;
  studentProfile: StudentProfileDetails | null;
  consultantProfile: ConsultantProfileDetails | null;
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

export enum DocumentType {
  PASSPORT = "passport",
  ACADEMIC_TRANSCRIPT = "academic_transcript",
  DEGREE_CERTIFICATE = "degree_certificate",
  ENGLISH_TEST = "english_test",
  STATEMENT_OF_PURPOSE = "statement_of_purpose",
  RECOMMENDATION_LETTER = "recommendation_letter",
  CV = "cv",
  FINANCIAL_PROOF = "financial_proof",
  PASSPORT_PHOTO = "passport_photo",
  OTHER = "other",
}

export enum DocumentStatus {
  UPLOADED = "uploaded",
  UNDER_REVIEW = "under_review",
  APPROVED = "approved",
  REJECTED = "rejected",
}

export enum AiReviewStatus {
  PENDING = "pending",
  PROCESSING = "processing",
  COMPLETED = "completed",
  FAILED = "failed",
  SKIPPED = "skipped",
}

export interface AiReviewIssue {
  severity: "info" | "warning" | "error";
  message: string;
}

export interface ApplicationDocument {
  id: string;
  applicationId: string;
  uploadedById: string | null;
  type: DocumentType;
  originalName: string;
  storedName: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  status: DocumentStatus;
  reviewNotes: string | null;
  aiReviewStatus: AiReviewStatus;
  aiSummary: string | null;
  aiIssues: AiReviewIssue[] | null;
  aiReviewedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ChecklistItem {
  type: DocumentType;
  label: string;
  description: string;
  required: boolean;
  documents: ApplicationDocument[];
  status: DocumentStatus | null;
}

export interface Checklist {
  applicationId: string;
  items: ChecklistItem[];
  completedRequired: number;
  totalRequired: number;
  readinessPercentage: number;
  applicationStatus: ApplicationStatus;
}

export const DOCUMENT_STATUS_LABELS: Record<DocumentStatus, string> = {
  [DocumentStatus.UPLOADED]: "Uploaded",
  [DocumentStatus.UNDER_REVIEW]: "Under review",
  [DocumentStatus.APPROVED]: "Approved",
  [DocumentStatus.REJECTED]: "Rejected",
};

export const DOCUMENT_ACCEPT = "application/pdf,image/png,image/jpeg,image/webp";
export const DOCUMENT_MAX_SIZE_BYTES = 10 * 1024 * 1024;

export enum ChatRole {
  USER = "user",
  ASSISTANT = "assistant",
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  role: ChatRole;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface Conversation {
  id: string;
  userId: string;
  applicationId: string | null;
  title: string;
  lastMessageAt: string | null;
  createdAt: string;
  updatedAt: string;
  messages?: ChatMessage[];
}

export interface MessageSender {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  avatarUrl: string | null;
}

export interface ApplicationMessage {
  id: string;
  applicationId: string;
  senderId: string;
  sender: MessageSender;
  content: string;
  readAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UnreadCount {
  applicationId: string;
  unread: number;
}
