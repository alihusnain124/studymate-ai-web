"use client";

import { useEffect, useState } from "react";
import { Briefcase, FileText, GraduationCap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { usersApi } from "@/features/users/services";
import { applicationsApi } from "@/features/applications/services";
import { consultantsApi } from "@/features/consultants/services";

export default function AdminOverviewPage() {
  const [loading, setLoading] = useState(true);
  const [counts, setCounts] = useState({ students: 0, consultants: 0, applications: 0 });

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
        students: users.filter((u) => u.role === "student").length,
        consultants: consultants.length,
        applications: applications.length,
      });
      setLoading(false);
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner className="size-6" />
      </div>
    );
  }

  const tiles = [
    { label: "Students", value: counts.students, icon: GraduationCap },
    { label: "Consultants", value: counts.consultants, icon: Briefcase },
    { label: "Applications", value: counts.applications, icon: FileText },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold tracking-tight">Overview</h1>
      <p className="mt-1 text-muted-foreground">A platform-wide snapshot.</p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {tiles.map(({ label, value, icon: Icon }) => (
          <Card key={label}>
            <CardContent className="flex items-center gap-4 py-6">
              <span className="flex size-10 items-center justify-center rounded-xl bg-secondary">
                <Icon className="size-5" />
              </span>
              <div>
                <p className="text-2xl font-bold tabular-nums">{value}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
