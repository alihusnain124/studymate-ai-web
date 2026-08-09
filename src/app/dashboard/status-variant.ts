import { ApplicationStatus } from "@/types";

export const STATUS_VARIANT: Record<ApplicationStatus, "secondary" | "warning" | "success" | "accent"> = {
  [ApplicationStatus.DRAFT]: "secondary",
  [ApplicationStatus.IN_PROGRESS]: "warning",
  [ApplicationStatus.DOCUMENT_REVIEW]: "warning",
  [ApplicationStatus.READY]: "success",
  [ApplicationStatus.SUBMITTED]: "accent",
  [ApplicationStatus.COMPLETED]: "success",
};
