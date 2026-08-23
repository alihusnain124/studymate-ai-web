"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { CheckCircle2, CircleAlert, MessagesSquare, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/app-shell";
import { ChecklistSlot } from "@/components/documents/checklist-slot";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearChecklist } from "@/features/documents/slice";
import { fetchChecklist } from "@/features/documents/thunk";
import {
  AiReviewStatus,
  APPLICATION_STATUS_LABELS,
  DEGREE_LEVEL_LABELS,
  DocumentStatus,
  INTAKE_TERM_LABELS,
  UserRole,
} from "@/types";
import { STATUS_VARIANT } from "@/app/dashboard/status-variant";

export default function DocumentsPage() {
  const params = useParams<{ id: string }>();
  const applicationId = params.id;
  const dispatch = useAppDispatch();

  const { user } = useAppSelector((state) => state.auth);
  const { items: applications } = useAppSelector((state) => state.applications);
  const { checklist, status, error } = useAppSelector((state) => state.documents);

  const application = applications.find((item) => item.id === applicationId);

  useEffect(() => {
    if (user) dispatch(fetchChecklist(applicationId));
  }, [user, applicationId, dispatch]);

  useEffect(() => () => void dispatch(clearChecklist()), [dispatch]);

  // Reviews run on a queue — poll only while one is actually in flight.
  const reviewInFlight =
    checklist?.items.some((item) =>
      item.documents.some(
        (document) =>
          document.aiReviewStatus === AiReviewStatus.PENDING ||
          document.aiReviewStatus === AiReviewStatus.PROCESSING,
      ),
    ) ?? false;

  useEffect(() => {
    if (!reviewInFlight) return;
    const timer = setInterval(() => void dispatch(fetchChecklist(applicationId)), 5000);
    return () => clearInterval(timer);
  }, [reviewInFlight, applicationId, dispatch]);

  const canReview = user?.role === UserRole.CONSULTANT || user?.role === UserRole.ADMIN;

  const required = checklist?.items.filter((item) => item.required) ?? [];
  const optional = checklist?.items.filter((item) => !item.required) ?? [];
  const flagged =
    checklist?.items.flatMap((item) =>
      item.documents.filter(
        (document) =>
          document.status === DocumentStatus.REJECTED ||
          (document.aiIssues ?? []).some((issue) => issue.severity === "error"),
      ),
    ) ?? [];

  return (
    <AppShell
      title="Documents"
      description={
        application
          ? `${application.university?.name} · ${application.program?.name}`
          : "Upload and track every file this application needs"
      }
      actions={
        application?.consultant ? (
          <Link
            href={`/applications/${applicationId}/messages`}
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "hidden sm:inline-flex")}
          >
            <MessagesSquare className="size-4" />
            Message
          </Link>
        ) : null
      }
    >
      {status === "failed" ? (
        <Card>
          <CardContent className="py-12 text-center text-sm text-destructive">{error}</CardContent>
        </Card>
      ) : !checklist ? (
        <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
          <div className="flex flex-col gap-3">
            {Array.from({ length: 5 }).map((_, index) => (
              <Skeleton key={index} className="h-28" />
            ))}
          </div>
          <Skeleton className="h-64" />
        </div>
      ) : (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
          {/* ---- Checklist ---- */}
          <div className="flex flex-col gap-6">
            <section>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Required · {checklist.completedRequired}/{checklist.totalRequired}
                </h2>
              </div>
              <div className="flex flex-col gap-3">
                {required.map((item) => (
                  <ChecklistSlot
                    key={item.type}
                    applicationId={applicationId}
                    item={item}
                    canReview={canReview}
                  />
                ))}
              </div>
            </section>

            <section>
              <h2 className="mb-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Optional
              </h2>
              <div className="flex flex-col gap-3">
                {optional.map((item) => (
                  <ChecklistSlot
                    key={item.type}
                    applicationId={applicationId}
                    item={item}
                    canReview={canReview}
                  />
                ))}
              </div>
            </section>
          </div>

          {/* ---- Summary rail ---- */}
          <aside className="flex flex-col gap-4 xl:sticky xl:top-22 xl:self-start">
            <Card>
              <CardContent className="pt-5">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                      Readiness
                    </p>
                    <p className="mt-1 font-display text-4xl tabular-nums">
                      {checklist.readinessPercentage}
                      <span className="text-xl text-muted-foreground">%</span>
                    </p>
                  </div>
                  {application && (
                    <Badge variant={STATUS_VARIANT[application.status]}>
                      {APPLICATION_STATUS_LABELS[application.status]}
                    </Badge>
                  )}
                </div>
                <Progress value={checklist.readinessPercentage} className="mt-4" />
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  An upload counts for half a slot; approval by your consultant counts it in full.
                </p>
              </CardContent>
            </Card>

            {application && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Application</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-2 text-sm">
                  <Row label="Destination">
                    {application.country?.flagEmoji} {application.country?.name}
                  </Row>
                  <Row label="Degree">{DEGREE_LEVEL_LABELS[application.degreeLevel]}</Row>
                  <Row label="Intake">
                    {INTAKE_TERM_LABELS[application.intakeTerm]} {application.intakeYear}
                  </Row>
                  <Row label="Consultant">
                    {application.consultant?.user?.fullName ?? "Self-managed"}
                  </Row>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  {flagged.length > 0 ? (
                    <CircleAlert className="size-4 text-destructive" />
                  ) : (
                    <CheckCircle2 className="size-4 text-success" />
                  )}
                  {flagged.length > 0 ? "Needs your attention" : "Nothing flagged"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {flagged.length === 0 ? (
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    No rejected files and no blocking issues from the AI review.
                  </p>
                ) : (
                  <ul className="flex flex-col gap-2">
                    {flagged.slice(0, 5).map((document) => (
                      <li key={document.id} className="text-xs leading-relaxed">
                        <span className="font-medium">{document.originalName}</span>
                        <span className="text-muted-foreground">
                          {" — "}
                          {document.status === DocumentStatus.REJECTED
                            ? (document.reviewNotes ?? "Rejected by your consultant")
                            : ((document.aiIssues ?? []).find((issue) => issue.severity === "error")
                                ?.message ?? "Flagged in review")}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>

            <Link
              href={`/chat?application=${applicationId}`}
              className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-border-strong"
            >
              <Sparkles className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">Not sure about a document?</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                  Ask the assistant what&apos;s expected for this slot.
                </span>
              </span>
            </Link>
          </aside>
        </div>
      )}
    </AppShell>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="truncate text-right text-sm">{children}</span>
    </div>
  );
}
