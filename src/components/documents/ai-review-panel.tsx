"use client";

import { AlertTriangle, CircleAlert, Info, RefreshCw, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import { useAppDispatch } from "@/store/hooks";
import { requestDocumentReview } from "@/features/documents/thunk";
import { AiReviewStatus, type AiReviewIssue, type ApplicationDocument } from "@/types";

const SEVERITY: Record<
  AiReviewIssue["severity"],
  { icon: typeof Info; className: string; label: string }
> = {
  error: { icon: CircleAlert, className: "text-destructive", label: "Blocking" },
  warning: { icon: AlertTriangle, className: "text-warning", label: "Check" },
  info: { icon: Info, className: "text-muted-foreground", label: "Note" },
};

export function AiReviewPanel({
  applicationId,
  document,
}: {
  applicationId: string;
  document: ApplicationDocument;
}) {
  const dispatch = useAppDispatch();

  async function handleRerun() {
    const result = await dispatch(requestDocumentReview({ applicationId, id: document.id }));
    if (requestDocumentReview.rejected.match(result)) {
      toast.error(result.error.message ?? "Couldn't start the review.");
    } else {
      toast.info("Re-running the AI review");
    }
  }

  if (document.aiReviewStatus === AiReviewStatus.SKIPPED) return null;

  if (
    document.aiReviewStatus === AiReviewStatus.PENDING ||
    document.aiReviewStatus === AiReviewStatus.PROCESSING
  ) {
    return (
      <p className="mt-2.5 flex items-center gap-2 rounded-lg border border-dashed border-border px-3 py-2 text-xs text-muted-foreground">
        <Spinner className="size-3.5 text-primary" />
        AI is reading this document…
      </p>
    );
  }

  if (document.aiReviewStatus === AiReviewStatus.FAILED) {
    return (
      <div className="mt-2.5 flex items-center justify-between gap-2 rounded-lg border border-dashed border-border px-3 py-2 text-xs text-muted-foreground">
        <span>The AI review didn&apos;t finish.</span>
        <button
          type="button"
          onClick={handleRerun}
          className="flex items-center gap-1.5 font-medium text-primary hover:underline"
        >
          <RefreshCw className="size-3.5" />
          Try again
        </button>
      </div>
    );
  }

  const issues = document.aiIssues ?? [];
  const blocking = issues.some((issue) => issue.severity === "error");

  return (
    <div
      className={cn(
        "mt-2.5 rounded-lg border px-3 py-2.5",
        blocking ? "border-destructive/25 bg-destructive/5" : "border-border bg-card",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-accent uppercase">
          <Sparkles className="size-3.5" />
          AI review
        </p>
        <button
          type="button"
          onClick={handleRerun}
          title="Review again"
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          <RefreshCw className="size-3.5" />
        </button>
      </div>

      {document.aiSummary && (
        <p className="mt-1.5 text-xs leading-relaxed">{document.aiSummary}</p>
      )}

      {issues.length === 0 ? (
        <p className="mt-2 text-xs font-medium text-success">No problems found.</p>
      ) : (
        <ul className="mt-2 flex flex-col gap-1.5">
          {issues.map((issue, index) => {
            const { icon: Icon, className, label } = SEVERITY[issue.severity];
            return (
              <li key={index} className="flex items-start gap-2 text-xs leading-relaxed">
                <Icon className={cn("mt-0.5 size-3.5 shrink-0", className)} />
                <span>
                  <span className={cn("font-medium", className)}>{label}:</span> {issue.message}
                </span>
              </li>
            );
          })}
        </ul>
      )}

      <p className="mt-2 text-[11px] text-muted-foreground">
        Automated first pass — your consultant makes the final call.
      </p>
    </div>
  );
}
