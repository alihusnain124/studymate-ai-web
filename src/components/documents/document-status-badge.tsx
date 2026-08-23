import { Badge } from "@/components/ui/badge";
import { DOCUMENT_STATUS_LABELS, DocumentStatus } from "@/types";

const STATUS_VARIANT: Record<DocumentStatus, "secondary" | "warning" | "success" | "destructive"> = {
  [DocumentStatus.UPLOADED]: "secondary",
  [DocumentStatus.UNDER_REVIEW]: "warning",
  [DocumentStatus.APPROVED]: "success",
  [DocumentStatus.REJECTED]: "destructive",
};

export function DocumentStatusBadge({ status }: { status: DocumentStatus }) {
  return <Badge variant={STATUS_VARIANT[status]}>{DOCUMENT_STATUS_LABELS[status]}</Badge>;
}
