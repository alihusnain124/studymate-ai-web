"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  CircleDashed,
  FileStack,
  Gauge,
  GraduationCap,
  MailWarning,
  MessagesSquare,
  Plus,
  Sparkles,
  UserRound,
} from "lucide-react";
import { AppShell } from "@/components/shell/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { StatCard } from "@/components/ui/stat-card";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchChecklist } from "@/features/documents/thunk";
import {
  APPLICATION_STATUS_LABELS,
  DEGREE_LEVEL_LABELS,
  DocumentStatus,
  INTAKE_TERM_LABELS,
  UserRole,
} from "@/types";
import { ConsultantDashboard } from "./consultant-dashboard";
import { STATUS_VARIANT } from "./status-variant";

export default function DashboardPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const { user } = useAppSelector((state) => state.auth);
  const { items: applications, status } = useAppSelector((state) => state.applications);
  const { checklist } = useAppSelector((state) => state.documents);
  const { unread } = useAppSelector((state) => state.messages);

  const application = applications[0];
  const isStudent = user?.role === UserRole.STUDENT;

  useEffect(() => {
    if (user?.role === UserRole.ADMIN) {
      router.replace("/admin");
    }
  }, [user, router]);

  // Students with no application belong in onboarding, not here.
  useEffect(() => {
    if (isStudent && status === "succeeded" && applications.length === 0) {
      router.replace("/onboarding");
    }
  }, [isStudent, status, applications.length, router]);

  useEffect(() => {
    if (isStudent && application) {
      dispatch(fetchChecklist(application.id));
    }
  }, [isStudent, application, dispatch]);

  const firstName = user?.fullName.split(" ")[0] ?? "there";
  const unreadForApplication =
    unread.find((item) => item.applicationId === application?.id)?.unread ?? 0;

  const outstanding =
    checklist?.items.filter(
      (item) => item.required && (item.status === null || item.status === DocumentStatus.REJECTED),
    ) ?? [];
  const approved =
    checklist?.items.filter((item) => item.required && item.status === DocumentStatus.APPROVED) ??
    [];

  return (
    <AppShell
      title={user?.role === UserRole.CONSULTANT ? "Consultant workspace" : "Overview"}
      description={
        user?.role === UserRole.CONSULTANT
          ? "Your students and their applications"
          : "Where your application stands today"
      }
      actions={
        isStudent && application ? (
          <Link
            href={`/applications/${application.id}/documents`}
            className={cn(buttonVariants({ size: "sm" }), "hidden sm:inline-flex")}
          >
            <FileStack className="size-4" />
            Documents
          </Link>
        ) : null
      }
    >
      {user?.role === UserRole.CONSULTANT ? (
        <ConsultantDashboard />
      ) : (
        <div className="flex flex-col gap-8">
          {/* ---- Greeting ---- */}
          <section className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-8">
            <div>
              <p className="eyebrow">
                {application
                  ? `${application.country?.flagEmoji ?? ""} ${application.country?.name ?? "Your destination"}`
                  : "Welcome"}
              </p>
              <h2 className="mt-3 font-display text-4xl tracking-tight">Hi {firstName}</h2>
              <p className="mt-2.5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                  {outstanding.length > 0
                    ? `${outstanding.length} required document${outstanding.length === 1 ? "" : "s"} still needs your attention.`
                  : "Everything required is in — your consultant takes it from here."}
              </p>
            </div>
            {application && (
              <div className="flex gap-2">
                <Link
                  href={`/applications/${application.id}/documents`}
                  className={cn(buttonVariants({ size: "lg" }))}
                >
                  Continue
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href={`/chat?application=${application.id}`}
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
                >
                  <Sparkles className="size-4" />
                  Ask AI
                </Link>
              </div>
            )}
          </section>

          {!user?.isEmailVerified && (
            <div className="flex items-center gap-3 rounded-xl border border-warning/30 bg-warning/10 px-4 py-3 text-sm text-warning">
              <MailWarning className="size-4 shrink-0" />
              Verify your email — we sent a link from StudyMate AI.
            </div>
          )}

          {status === "loading" && !application ? (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} className="h-28" />
              ))}
            </div>
          ) : application ? (
            <>
              {/* ---- Metrics ---- */}
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                  icon={Gauge}
                  label="Readiness"
                  value={`${application.readinessPercentage}%`}
                  hint={
                    checklist
                      ? `${checklist.completedRequired} of ${checklist.totalRequired} required uploaded`
                      : "Based on your required documents"
                  }
                />
                <StatCard
                  icon={CheckCircle2}
                  label="Approved"
                  value={checklist ? `${approved.length}/${checklist.totalRequired}` : "—"}
                  hint="Signed off by your consultant"
                />
                <StatCard
                  icon={Sparkles}
                  label="Status"
                  value={
                    <span className="text-lg">
                      {APPLICATION_STATUS_LABELS[application.status]}
                    </span>
                  }
                  hint={DEGREE_LEVEL_LABELS[application.degreeLevel]}
                />
                <StatCard
                  icon={CalendarClock}
                  label="Intake"
                  value={
                    <span className="text-lg">
                      {INTAKE_TERM_LABELS[application.intakeTerm]} {application.intakeYear}
                    </span>
                  }
                  hint="Target start"
                />
              </div>

              {/* ---- Main grid ---- */}
              <div className="grid gap-4 xl:grid-cols-3">
                <Card className="xl:col-span-2">
                  <CardHeader className="flex-row items-start justify-between gap-4 space-y-0">
                    <div className="flex items-start gap-4">
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-2xl">
                        {application.country?.flagEmoji ?? "🎓"}
                      </span>
                      <div>
                        <CardTitle className="text-lg">{application.university?.name}</CardTitle>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {application.program?.name} ·{" "}
                          {DEGREE_LEVEL_LABELS[application.degreeLevel]}
                        </p>
                      </div>
                    </div>
                    <Badge variant={STATUS_VARIANT[application.status]}>
                      {APPLICATION_STATUS_LABELS[application.status]}
                    </Badge>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Application readiness</span>
                      <span className="font-semibold tabular-nums">
                        {application.readinessPercentage}%
                      </span>
                    </div>
                    <Progress value={application.readinessPercentage} />

                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-border bg-surface p-3.5">
                        <p className="flex items-center gap-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                          <UserRound className="size-3.5" />
                          Consultant
                        </p>
                        <p className="mt-1.5 text-sm">
                          {application.consultant?.user?.fullName ??
                            "Self-managed — you're driving this one."}
                        </p>
                        {application.consultant && (
                          <Link
                            href={`/applications/${application.id}/messages`}
                            className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                          >
                            <MessagesSquare className="size-3.5" />
                            Open messages
                            {unreadForApplication > 0 && (
                              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold text-destructive-foreground">
                                {unreadForApplication}
                              </span>
                            )}
                          </Link>
                        )}
                      </div>
                      <div className="rounded-xl border border-border bg-surface p-3.5">
                        <p className="flex items-center gap-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                          <CalendarClock className="size-3.5" />
                          Intake
                        </p>
                        <p className="mt-1.5 text-sm">
                          {INTAKE_TERM_LABELS[application.intakeTerm]} {application.intakeYear}
                        </p>
                        <p className="mt-2 text-xs text-muted-foreground">
                          Keep documents current — most expire.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* ---- Next steps ---- */}
                <Card>
                  <CardHeader>
                    <CardTitle>Next steps</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {!checklist ? (
                      <div className="flex flex-col gap-2">
                        {Array.from({ length: 4 }).map((_, index) => (
                          <Skeleton key={index} className="h-10" />
                        ))}
                      </div>
                    ) : outstanding.length === 0 ? (
                      <EmptyState
                        icon={CheckCircle2}
                        title="All required documents are in"
                        description="Nothing is waiting on you right now."
                        className="py-8"
                      />
                    ) : (
                      <ul className="flex flex-col gap-1.5">
                        {outstanding.slice(0, 6).map((item) => (
                          <li key={item.type}>
                            <Link
                              href={`/applications/${application.id}/documents`}
                              className="flex items-center gap-3 rounded-lg border border-border px-3 py-2.5 text-sm transition-colors hover:border-primary/40 hover:bg-primary/5"
                            >
                              {item.status === DocumentStatus.REJECTED ? (
                                <span className="size-2 shrink-0 rounded-full bg-destructive" />
                              ) : (
                                <CircleDashed className="size-4 shrink-0 text-muted-foreground" />
                              )}
                              <span className="flex-1 truncate">{item.label}</span>
                              <span className="text-xs text-muted-foreground">
                                {item.status === DocumentStatus.REJECTED ? "Re-upload" : "Upload"}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </CardContent>
                </Card>
              </div>

              {applications.length > 1 && (
                <section>
                  <h3 className="mb-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                    Other applications
                  </h3>
                  <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                    {applications.slice(1).map((item) => (
                      <Link
                        key={item.id}
                        href={`/applications/${item.id}/documents`}
                        className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5 transition-colors hover:border-border-strong"
                      >
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-lg">
                          {item.country?.flagEmoji ?? "🎓"}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium">
                            {item.university?.name}
                          </span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {item.program?.name}
                          </span>
                        </span>
                        <Badge variant={STATUS_VARIANT[item.status]}>
                          {item.readinessPercentage}%
                        </Badge>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </>
          ) : (
            <Card>
              <EmptyState
                icon={GraduationCap}
                title="No application yet"
                description="Tell us where you want to study and we'll build your document plan."
                action={
                  <Button onClick={() => router.push("/onboarding")} className="mt-2">
                    <Plus className="size-4" />
                    Start your application
                  </Button>
                }
              />
            </Card>
          )}
        </div>
      )}
    </AppShell>
  );
}
