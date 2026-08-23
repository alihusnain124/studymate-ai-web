"use client";

import { useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  FileText,
  Plus,
  Trash2,
  UploadCloud,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/input";
import { API_ORIGIN } from "@/lib/axios";
import { cn } from "@/lib/utils";
import { useAppDispatch } from "@/store/hooks";
import { deleteDocument, updateDocumentStatus, uploadDocument } from "@/features/documents/thunk";
import {
  DOCUMENT_ACCEPT,
  DOCUMENT_MAX_SIZE_BYTES,
  DocumentStatus,
  type ApplicationDocument,
  type ChecklistItem,
} from "@/types";
import { AiReviewPanel } from "./ai-review-panel";
import { DocumentStatusBadge } from "./document-status-badge";

function formatSize(bytes: number): string {
  const megabytes = bytes / (1024 * 1024);
  return megabytes >= 1
    ? `${megabytes.toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

interface ChecklistSlotProps {
  applicationId: string;
  item: ChecklistItem;
  /** The assigned consultant or an admin — they can approve and reject. */
  canReview: boolean;
}

export function ChecklistSlot({ applicationId, item, canReview }: ChecklistSlotProps) {
  const dispatch = useAppDispatch();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [expanded, setExpanded] = useState(true);
  const [busyDocumentId, setBusyDocumentId] = useState<string | null>(null);
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectNote, setRejectNote] = useState("");

  async function upload(file: File) {
    if (file.size > DOCUMENT_MAX_SIZE_BYTES) {
      toast.error("That file is larger than 10MB.");
      return;
    }

    setUploading(true);
    const result = await dispatch(uploadDocument({ applicationId, type: item.type, file }));
    setUploading(false);

    if (uploadDocument.fulfilled.match(result)) {
      toast.success(`${item.label} uploaded`, { description: "AI review has started." });
    } else {
      toast.error(result.error.message ?? "Upload failed. Please try again.");
    }
  }

  async function handleDelete(document: ApplicationDocument) {
    setBusyDocumentId(document.id);
    const result = await dispatch(deleteDocument({ applicationId, id: document.id }));
    setBusyDocumentId(null);

    if (deleteDocument.fulfilled.match(result)) {
      toast.success("Document removed");
    } else {
      toast.error(result.error.message ?? "Couldn't remove that document.");
    }
  }

  async function handleReview(
    document: ApplicationDocument,
    status: DocumentStatus,
    reviewNotes?: string,
  ) {
    setBusyDocumentId(document.id);
    const result = await dispatch(
      updateDocumentStatus({ applicationId, id: document.id, status, reviewNotes }),
    );
    setBusyDocumentId(null);

    if (updateDocumentStatus.fulfilled.match(result)) {
      setRejectingId(null);
      setRejectNote("");
      toast.success(status === DocumentStatus.APPROVED ? "Document approved" : "Document rejected");
    } else {
      toast.error(result.error.message ?? "Couldn't update that document.");
    }
  }

  const empty = item.documents.length === 0;

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);
        const file = event.dataTransfer.files?.[0];
        if (file) void upload(file);
      }}
      className={cn(
        "rounded-xl border bg-card transition-colors",
        dragging ? "border-primary bg-primary/5" : "border-border",
      )}
    >
      <div className="flex flex-wrap items-start gap-3 p-4">
        <span
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-lg border",
            item.status === DocumentStatus.APPROVED
              ? "border-success/30 bg-success/12 text-success"
              : item.status === DocumentStatus.REJECTED
                ? "border-destructive/30 bg-destructive/12 text-destructive"
                : empty
                  ? "border-border bg-surface text-muted-foreground"
                  : "border-primary/30 bg-primary/12 text-primary",
          )}
        >
          {item.status === DocumentStatus.APPROVED ? (
            <CheckCircle2 className="size-5" />
          ) : (
            <FileText className="size-5" />
          )}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-medium">{item.label}</h3>
            {item.required ? (
              <span className="rounded-full bg-destructive/12 px-2 py-0.5 text-[11px] font-medium text-destructive">
                Required
              </span>
            ) : (
              <span className="text-[11px] text-muted-foreground">Optional</span>
            )}
            {item.status && <DocumentStatusBadge status={item.status} />}
          </div>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
        </div>

        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant={empty ? "default" : "outline"}
            size="sm"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
          >
            {uploading ? (
              <Spinner className="size-4" />
            ) : empty ? (
              <UploadCloud className="size-4" />
            ) : (
              <Plus className="size-4" />
            )}
            {empty ? "Upload" : "Add"}
          </Button>
          {!empty && (
            <button
              type="button"
              onClick={() => setExpanded((open) => !open)}
              aria-label={expanded ? "Collapse files" : "Expand files"}
              className="flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <ChevronDown className={cn("size-4 transition-transform", expanded && "rotate-180")} />
            </button>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept={DOCUMENT_ACCEPT}
          onChange={(event) => {
            const file = event.target.files?.[0];
            // Reset so re-picking the same file still fires onChange.
            event.target.value = "";
            if (file) void upload(file);
          }}
          className="hidden"
        />
      </div>

      {empty ? (
        <p className="border-t border-dashed border-border px-4 py-3 text-xs text-muted-foreground">
          Drop a file here, or click Upload. PDF, PNG, JPEG or WebP up to 10MB.
        </p>
      ) : (
        expanded && (
          <ul className="flex flex-col gap-2 border-t border-border p-4 pt-3">
            {item.documents.map((document) => (
              <li key={document.id} className="rounded-lg border border-border bg-surface/60 p-3">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`${API_ORIGIN}${document.url}`}
                    target="_blank"
                    rel="noreferrer"
                    className="min-w-0 flex-1 truncate text-sm font-medium hover:text-primary hover:underline"
                  >
                    {document.originalName}
                  </a>
                  <span className="text-xs tabular-nums text-muted-foreground">
                    {formatSize(document.sizeBytes)}
                  </span>
                  <DocumentStatusBadge status={document.status} />

                  {busyDocumentId === document.id ? (
                    <Spinner className="size-4" />
                  ) : (
                    <div className="flex items-center gap-1">
                      {canReview && document.status !== DocumentStatus.APPROVED && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          title="Approve"
                          onClick={() => handleReview(document, DocumentStatus.APPROVED)}
                        >
                          <CheckCircle2 className="size-4 text-success" />
                        </Button>
                      )}
                      {canReview && document.status !== DocumentStatus.REJECTED && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          title="Reject"
                          onClick={() => {
                            setRejectingId(document.id);
                            setRejectNote("");
                          }}
                        >
                          <XCircle className="size-4 text-destructive" />
                        </Button>
                      )}
                      {!canReview && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          title="Delete"
                          disabled={document.status === DocumentStatus.APPROVED}
                          onClick={() => handleDelete(document)}
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      )}
                    </div>
                  )}
                </div>

                <AiReviewPanel applicationId={applicationId} document={document} />

                {document.reviewNotes && (
                  <p className="mt-2 rounded-lg border border-border bg-card px-3 py-2 text-xs leading-relaxed">
                    <span className="font-medium">Consultant note:</span>{" "}
                    <span className="text-muted-foreground">{document.reviewNotes}</span>
                  </p>
                )}

                {rejectingId === document.id && (
                  <div className="mt-3 flex flex-col gap-2">
                    <Textarea
                      value={rejectNote}
                      onChange={(event) => setRejectNote(event.target.value)}
                      rows={2}
                      maxLength={1000}
                      placeholder="Tell the student what needs fixing"
                      className="text-xs"
                    />
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        disabled={!rejectNote.trim()}
                        onClick={() =>
                          handleReview(document, DocumentStatus.REJECTED, rejectNote.trim())
                        }
                      >
                        Reject document
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setRejectingId(null)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )
      )}
    </div>
  );
}
