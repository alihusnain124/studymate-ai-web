"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Briefcase, FileStack, GraduationCap } from "lucide-react";
import { AppShell } from "@/components/shell/app-shell";
import { Skeleton } from "@/components/ui/skeleton";
import { StatCard } from "@/components/ui/stat-card";
import { applicationsApi } from "@/features/applications/services";
import { consultantsApi } from "@/features/consultants/services";
import { usersApi } from "@/features/users/services";
import { ApplicationStatus, UserRole } from "@/types";

interface Counts {
  students: number;
  consultants: number;
  applications: number;
  submitted: number;
}

export default function AdminOverviewPage() {
  const [counts, setCounts] = useState<Counts | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const [users, applications, consultants] = await Promise.all([
        usersApi.list(),
        applicationsApi.list(),
        consultantsApi.list({ includeUnavailable: true }),
      ]);
      if (cancelled) return;

      setCounts({
        students: users.filter((user) => user.role === UserRole.STUDENT).length,
        consultants: consultants.length,
        applications: applications.length,
        submitted: applications.filter((application) =>
          [ApplicationStatus.SUBMITTED, ApplicationStatus.COMPLETED].includes(application.status),
        ).length,
      });
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <AppShell title="Overview" description="A platform-wide snapshot">
      {!counts ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-28" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard icon={GraduationCap} label="Students" value={counts.students} />
            <StatCard icon={Briefcase} label="Consultants" value={counts.consultants} />
            <StatCard icon={FileStack} label="Applications" value={counts.applications} />
            <StatCard
              icon={FileStack}
              label="Submitted"
              value={counts.submitted}
              hint="Submitted or completed"
            />
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              { href: "/admin/applications", label: "Applications", hint: "Reassign consultants" },
              { href: "/admin/consultants", label: "Consultants", hint: "Availability and load" },
              { href: "/admin/students", label: "Students", hint: "Accounts and verification" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-border-strong"
              >
                <p className="text-sm font-medium">{link.label}</p>
                <p className="mt-1 text-xs text-muted-foreground">{link.hint}</p>
              </Link>
            ))}
          </div>
        </>
      )}
    </AppShell>
  );
}
