"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CalendarClock,
  FileText,
  Gauge,
  GraduationCap,
  ListChecks,
  LogOut,
  Mail,
  MessageCircleMore,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  UserCircle,
  UserRound,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { logoutUser } from "@/features/auth/thunk";
import { fetchApplications } from "@/features/applications/thunk";
import { APPLICATION_STATUS_LABELS, DEGREE_LEVEL_LABELS, INTAKE_TERM_LABELS } from "@/types";
import { STATUS_VARIANT } from "./status-variant";
import { ConsultantDashboard } from "./consultant-dashboard";

const QUICK_ACTIONS = [
  { label: "Ask AI", icon: MessageCircleMore },
  { label: "Upload Document", icon: UploadCloud },
  { label: "View Checklist", icon: ListChecks },
  { label: "Review Application", icon: FileText },
];

export default function DashboardPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { user, initialized } = useAppSelector((state) => state.auth);
  const { items: applications, status } = useAppSelector((state) => state.applications);

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  useEffect(() => {
    if (initialized && !user) {
      router.replace("/login");
    }
  }, [initialized, user, router]);

  useEffect(() => {
    if (initialized && user?.role === "admin") {
      router.replace("/admin");
    }
  }, [initialized, user, router]);

  useEffect(() => {
    if (user) {
      dispatch(fetchApplications());
    }
  }, [user, dispatch]);

  useEffect(() => {
    if (user?.role === "student" && status === "succeeded" && applications.length === 0) {
      router.replace("/onboarding");
    }
  }, [user, status, applications.length, router]);

  async function handleLogout() {
    await dispatch(logoutUser());
    router.push("/login");
  }

  const isRedirectingToOnboarding =
    user?.role === "student" && status === "succeeded" && applications.length === 0;

  if (!initialized || !user || user.role === "admin" || isRedirectingToOnboarding) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner className="size-6" />
      </div>
    );
  }

  const primaryApplication = applications[0];
  const firstName = user.fullName.split(" ")[0];

  return (
    <div className="relative min-h-screen bg-background">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-96 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/4 size-128 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -top-32 right-1/4 size-96 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground shadow-sm">
              <GraduationCap className="size-5" />
            </span>
            <span className="font-display text-base font-bold tracking-tight">StudyMate AI</span>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="hidden capitalize sm:inline-flex">
              {user.role}
            </Badge>
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                title={user.fullName}
                onClick={() => setMenuOpen((v) => !v)}
                className="flex size-9 items-center justify-center rounded-full border border-border bg-secondary text-muted-foreground transition-colors hover:text-accent"
              >
                <UserCircle className="size-5" />
              </button>

              {menuOpen && (
                <div className="absolute right-0 z-20 mt-2 w-64 overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-lg">
                  <div className="px-4 py-3">
                    <p className="truncate text-sm font-semibold">{user.fullName}</p>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">{user.email}</p>
                  </div>
                  <div className="h-px bg-border" />
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(true);
                      setMenuOpen(false);
                    }}
                    className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm hover:bg-secondary"
                  >
                    <UserRound className="size-4 text-muted-foreground" />
                    Profile
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm text-destructive hover:bg-secondary"
                  >
                    <LogOut className="size-4" />
                    Log out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="relative mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-14">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Welcome back, <span className="text-accent">{firstName}</span>.
            </h1>
            <p className="mt-2 text-muted-foreground">
              {user.role === "student"
                ? "Here's where your application stands."
                : "Your consultant workspace."}
            </p>
          </div>
        </div>

        {!user.isEmailVerified && (
          <div className="mt-4 rounded-xl border border-warning/30 bg-warning/10 px-4 py-3 text-sm text-warning">
            Please verify your email — check your inbox for a link from StudyMate AI.
          </div>
        )}

        {user.role === "consultant" ? (
          <div className="mt-8">
            <ConsultantDashboard />
          </div>
        ) : (
        <>
        <div className="mt-8">
          {status === "loading" ? (
            <Spinner className="size-6" />
          ) : primaryApplication ? (
            <>
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <Card>
                  <CardContent className="flex items-center gap-3 py-5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
                      <Gauge className="size-5" />
                    </span>
                    <div>
                      <p className="text-2xl font-bold tabular-nums">
                        {primaryApplication.readinessPercentage}%
                      </p>
                      <p className="text-xs text-muted-foreground">Readiness</p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="flex items-center gap-3 py-5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
                      <Sparkles className="size-5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold leading-tight">
                        {APPLICATION_STATUS_LABELS[primaryApplication.status]}
                      </p>
                      <p className="text-xs text-muted-foreground">Status</p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="flex items-center gap-3 py-5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
                      <GraduationCap className="size-5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold leading-tight">
                        {DEGREE_LEVEL_LABELS[primaryApplication.degreeLevel]}
                      </p>
                      <p className="text-xs text-muted-foreground">Degree level</p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="flex items-center gap-3 py-5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
                      <CalendarClock className="size-5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold leading-tight">
                        {INTAKE_TERM_LABELS[primaryApplication.intakeTerm]}{" "}
                        {primaryApplication.intakeYear}
                      </p>
                      <p className="text-xs text-muted-foreground">Intake</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="mt-4 overflow-hidden">
                <div className="h-1 w-full bg-gradient-to-r from-accent via-accent/60 to-transparent" />
                <CardHeader className="flex-row items-start justify-between space-y-0">
                  <div className="flex items-start gap-4">
                    <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-secondary text-2xl">
                      {primaryApplication.country?.flagEmoji ?? "🎓"}
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Current application
                      </p>
                      <CardTitle className="mt-1 text-xl">
                        {primaryApplication.university?.name}
                      </CardTitle>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {primaryApplication.program?.name} ·{" "}
                        {DEGREE_LEVEL_LABELS[primaryApplication.degreeLevel]} ·{" "}
                        {INTAKE_TERM_LABELS[primaryApplication.intakeTerm]}{" "}
                        {primaryApplication.intakeYear}
                      </p>
                    </div>
                  </div>
                  <Badge variant={STATUS_VARIANT[primaryApplication.status]}>
                    {APPLICATION_STATUS_LABELS[primaryApplication.status]}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <div className="mb-1.5 flex items-center justify-between text-xs text-muted-foreground">
                    <span>Application readiness</span>
                    <span className="tabular-nums">{primaryApplication.readinessPercentage}%</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-accent/70 to-accent shadow-[0_0_12px_var(--accent)] transition-all"
                      style={{ width: `${primaryApplication.readinessPercentage}%` }}
                    />
                  </div>
                  <div className="mt-4 flex items-center gap-3 rounded-xl bg-secondary px-3.5 py-3">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                      <UserRound className="size-4" />
                    </span>
                    <div className="text-xs">
                      <p className="font-medium uppercase tracking-wider text-muted-foreground">
                        Consultant
                      </p>
                      {primaryApplication.consultant?.user?.fullName ? (
                        <p className="mt-0.5 text-sm text-foreground">
                          {primaryApplication.consultant.user.fullName}
                        </p>
                      ) : (
                        <p className="mt-0.5 text-sm text-foreground">
                          Self-managed — you&apos;re managing this application yourself.
                        </p>
                      )}
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">
                    Document checklist and AI review land in the next phase — readiness will track
                    real progress once that&apos;s wired up.
                  </p>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
                <GraduationCap className="size-10 text-muted-foreground" />
                <div>
                  <p className="font-medium">No application yet</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Tell us where you want to study and we&apos;ll set up your file.
                  </p>
                </div>
                <Button onClick={() => router.push("/onboarding")} className="mt-2">
                  <Plus className="size-4" />
                  Start your application
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="mt-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Quick actions
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {QUICK_ACTIONS.map(({ label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                disabled
                title="Coming in a future phase"
                className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-card px-4 py-6 text-sm text-muted-foreground opacity-60 transition-colors"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <Icon className="size-5" />
                </span>
                {label}
              </button>
            ))}
          </div>
        </div>

        {applications.length > 1 && (
          <div className="mt-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Other applications
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {applications.slice(1).map((app) => (
                <Link
                  key={app.id}
                  href="/dashboard"
                  className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5 text-sm transition-colors hover:border-accent/40 hover:bg-secondary"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-lg">
                    {app.country?.flagEmoji ?? "🎓"}
                  </span>
                  <span className="flex-1 truncate">
                    <span className="block truncate font-medium">{app.university?.name}</span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {app.program?.name}
                    </span>
                  </span>
                  <Badge variant={STATUS_VARIANT[app.status]}>
                    {APPLICATION_STATUS_LABELS[app.status]}
                  </Badge>
                </Link>
              ))}
            </div>
          </div>
        )}
        </>
        )}
      </main>

      {profileOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm"
          onClick={() => setProfileOpen(false)}
        >
          <Card className="w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
            <CardHeader className="flex-row items-start justify-between space-y-0">
              <CardTitle className="text-lg">Profile</CardTitle>
              <button
                type="button"
                onClick={() => setProfileOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4 text-center">
              <span className="flex size-16 items-center justify-center rounded-full bg-accent/15 text-accent">
                <UserCircle className="size-9" />
              </span>
              <div>
                <p className="text-base font-semibold">{user.fullName}</p>
                <p className="mt-1 flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
                  <Mail className="size-3.5" />
                  {user.email}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="capitalize">
                  {user.role}
                </Badge>
                {user.isEmailVerified ? (
                  <Badge variant="success">
                    <ShieldCheck className="size-3.5" />
                    Email verified
                  </Badge>
                ) : (
                  <Badge variant="warning">
                    <ShieldAlert className="size-3.5" />
                    Email unverified
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
