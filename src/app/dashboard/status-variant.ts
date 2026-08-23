import { ApplicationStatus } from "@/types";

export const STATUS_VARIANT: Record<
  ApplicationStatus,
  "secondary" | "warning" | "success" | "accent" | "default"
> = {
  [ApplicationStatus.DRAFT]: "secondary",
  [ApplicationStatus.IN_PROGRESS]: "warning",
  [ApplicationStatus.DOCUMENT_REVIEW]: "default",
  [ApplicationStatus.READY]: "success",
  [ApplicationStatus.SUBMITTED]: "accent",
  [ApplicationStatus.COMPLETED]: "success",
};
