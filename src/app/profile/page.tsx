"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarClock, GraduationCap, Mail, ShieldAlert, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/shell/app-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { UserAvatar } from "@/components/user-avatar";
import { useAppSelector } from "@/store/hooks";
import { usersApi } from "@/features/users/services";
import {
  APPLICATION_STATUS_LABELS,
  DEGREE_LEVEL_LABELS,
  GENDER_LABELS,
  INTAKE_TERM_LABELS,
  MARITAL_STATUS_LABELS,
  UserRole,
  type MyProfile,
} from "@/types";
import { STATUS_VARIANT } from "../dashboard/status-variant";

export default function ProfilePage() {
  const { user } = useAppSelector((state) => state.auth);
  const { items: applications, status } = useAppSelector((state) => state.applications);
  const [profile, setProfile] = useState<MyProfile | null>(null);

  const isConsultant = user?.role === UserRole.CONSULTANT;

  useEffect(() => {
    if (!user) return;
    let active = true;
    usersApi
      .getMyProfile()
      .then((result) => {
        if (active) setProfile(result);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [user]);

  const details = buildDetails(profile);

  return (
    <AppShell title="Profile" description="Your account and the applications attached to it">
      <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
        {/* ---- Identity ---- */}
        <Card className="h-fit">
          <CardContent className="flex flex-col items-start gap-5">
            <UserAvatar
              avatarUrl={user?.avatarUrl}
              fullName={user?.fullName}
              className="size-16 text-base"
            />
            <div>
              <p className="font-display text-xl">{user?.fullName}</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                <Mail className="size-3.5" />
                {user?.email}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="capitalize">
                {user?.role}
              </Badge>
              {user?.isEmailVerified ? (
                <Badge variant="success">
                  <ShieldCheck className="size-3" />
                  Verified
                </Badge>
              ) : (
                <Badge variant="warning">
                  <ShieldAlert className="size-3" />
                  Unverified
                </Badge>
              )}
            </div>

            <dl className="w-full border-t border-border pt-4 text-sm">
              <div className="flex items-center justify-between py-1.5">
                <dt className="text-muted-foreground">Applications</dt>
                <dd className="tabular-nums">{applications.length}</dd>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <dt className="text-muted-foreground">Average readiness</dt>
                <dd className="tabular-nums">
                  {applications.length
                    ? `${Math.round(
                        applications.reduce((sum, item) => sum + item.readinessPercentage, 0) /
                          applications.length,
                      )}%`
                    : "—"}
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        {/* ---- Personal details ---- */}
        <Card className="h-fit lg:col-start-1 lg:row-start-2">
          <CardHeader>
            <CardTitle>{isConsultant ? "Personal & practice details" : "Personal details"}</CardTitle>
          </CardHeader>
          <CardContent>
            {!profile ? (
              <div className="flex flex-col gap-2">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Skeleton key={index} className="h-6" />
                ))}
              </div>
            ) : details.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Nothing recorded yet — these are collected during onboarding.
              </p>
            ) : (
              <dl className="text-sm">
                {details.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-start justify-between gap-4 border-b border-border py-2 last:border-b-0"
                  >
                    <dt className="shrink-0 text-muted-foreground">{label}</dt>
                    <dd className="text-right break-words">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </CardContent>
        </Card>

        {/* ---- Applications ---- */}
        <Card className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <CardHeader>
            <CardTitle>{isConsultant ? "Assigned applications" : "Your applications"}</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {status === "loading" && applications.length === 0 ? (
              <div className="flex flex-col gap-px">
                {Array.from({ length: 3 }).map((_, index) => (
                  <Skeleton key={index} className="h-20 rounded-none" />
                ))}
              </div>
            ) : applications.length === 0 ? (
              <EmptyState
                icon={GraduationCap}
                title={isConsultant ? "No students assigned yet" : "No application yet"}
                description={
                  isConsultant
                    ? "Invite a student from your workspace and their file will appear here."
                    : "Start one from the overview and we'll build your document plan."
                }
              />
            ) : (
              <ul className="divide-y divide-border">
                {applications.map((application) => (
                  <li key={application.id}>
                    <Link
                      href={`/applications/${application.id}/documents`}
                      className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-secondary/50"
                    >
                      <span className="text-xl">{application.country?.flagEmoji ?? "🎓"}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium">
                          {application.university?.name ?? "University"}
                        </span>
                        <span className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
                          <span className="truncate">{application.program?.name}</span>
                          <span aria-hidden>·</span>
                          <span>{DEGREE_LEVEL_LABELS[application.degreeLevel]}</span>
                          <span aria-hidden>·</span>
                          <span className="flex items-center gap-1">
                            <CalendarClock className="size-3" />
                            {INTAKE_TERM_LABELS[application.intakeTerm]} {application.intakeYear}
                          </span>
                          {isConsultant && application.student?.user?.fullName && (
                            <>
                              <span aria-hidden>·</span>
                              <span>{application.student.user.fullName}</span>
                            </>
                          )}
                        </span>
                      </span>
                      <span className="hidden w-32 shrink-0 items-center gap-2 sm:flex">
                        <Progress value={application.readinessPercentage} />
                        <span className="text-xs tabular-nums text-muted-foreground">
                          {application.readinessPercentage}%
                        </span>
                      </span>
                      <Badge variant={STATUS_VARIANT[application.status]}>
                        {APPLICATION_STATUS_LABELS[application.status]}
                      </Badge>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

/** Flattens whichever role profile came back into label/value rows. */
function buildDetails(profile: MyProfile | null): [string, string][] {
  if (!profile) return [];

  const rows: [string, string | null | undefined][] = profile.consultantProfile
    ? [
        ["Father's name", profile.consultantProfile.fatherName],
        ["Gender", profile.consultantProfile.gender && GENDER_LABELS[profile.consultantProfile.gender]],
        ["Date of birth", profile.consultantProfile.dateOfBirth],
        ["Phone", profile.consultantProfile.phone],
        ["CNIC", profile.consultantProfile.cnic],
        ["Passport", profile.consultantProfile.passportNumber],
        ["Nationality", profile.consultantProfile.nationality],
        ["Agency", profile.consultantProfile.agencyName],
        ["Title", profile.consultantProfile.title],
        ["Licence number", profile.consultantProfile.licenseNumber],
        [
          "Experience",
          profile.consultantProfile.yearsOfExperience != null
            ? `${profile.consultantProfile.yearsOfExperience} years`
            : null,
        ],
        ["City", profile.consultantProfile.city],
        ["Office", profile.consultantProfile.officeAddress],
        ["Website", profile.consultantProfile.websiteUrl],
        [
          "Countries covered",
          profile.consultantProfile.countries?.map((country) => country.name).join(", "),
        ],
      ]
    : profile.studentProfile
      ? [
          ["Father's name", profile.studentProfile.fatherName],
          ["Mother's name", profile.studentProfile.motherName],
          ["Gender", profile.studentProfile.gender && GENDER_LABELS[profile.studentProfile.gender]],
          [
            "Marital status",
            profile.studentProfile.maritalStatus &&
              MARITAL_STATUS_LABELS[profile.studentProfile.maritalStatus],
          ],
          ["Date of birth", profile.studentProfile.dateOfBirth],
          ["Phone", profile.studentProfile.phone],
          ["CNIC", profile.studentProfile.cnic],
          ["Passport", profile.studentProfile.passportNumber],
          ["Passport expiry", profile.studentProfile.passportExpiry],
          ["Nationality", profile.studentProfile.nationality],
          ["City", profile.studentProfile.city],
          ["Address", profile.studentProfile.address],
          ["Highest qualification", profile.studentProfile.highestQualification],
          ["Emergency contact", profile.studentProfile.emergencyContactName],
          ["Emergency phone", profile.studentProfile.emergencyContactPhone],
        ]
      : [];

  return rows.filter((row): row is [string, string] => !!row[1]);
}
