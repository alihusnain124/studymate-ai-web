"use client";

import { useEffect, useState } from "react";
import { Briefcase } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/shell/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { consultantsApi } from "@/features/consultants/services";
import type { ConsultantProfile } from "@/types";

export default function AdminConsultantsPage() {
  const [consultants, setConsultants] = useState<ConsultantProfile[] | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);

  async function load() {
    setConsultants(await consultantsApi.list({ includeUnavailable: true }));
  }

  useEffect(() => {
    load();
  }, []);

  async function toggleAvailability(consultant: ConsultantProfile) {
    setSavingId(consultant.id);
    try {
      await consultantsApi.update(consultant.id, { isAvailable: !consultant.isAvailable });
      await load();
      toast.success(consultant.isAvailable ? "Marked unavailable" : "Marked available", {
        description: consultant.fullName,
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Couldn't update the consultant");
    } finally {
      setSavingId(null);
    }
  }

  return (
    <AppShell
      title="Consultants"
      description={consultants ? `${consultants.length} on the platform` : "Availability and load"}
    >
      <Card>
        <CardContent className="p-0">
          {!consultants ? (
            <div className="flex flex-col">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} className="h-20 rounded-none" />
              ))}
            </div>
          ) : consultants.length === 0 ? (
            <EmptyState icon={Briefcase} title="No consultants yet" />
          ) : (
            <ul className="divide-y divide-border">
              {consultants.map((consultant) => (
                <li
                  key={consultant.id}
                  className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{consultant.fullName}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{consultant.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {consultant.countries.map((country) => country.name).join(" · ") ||
                        "No countries listed"}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline">{consultant.studentsCount} students</Badge>
                    {consultant.rating != null && (
                      <Badge variant="outline">{consultant.rating.toFixed(1)} rating</Badge>
                    )}
                    <Badge variant={consultant.isAvailable ? "success" : "warning"}>
                      {consultant.isAvailable ? "Available" : "Unavailable"}
                    </Badge>
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={savingId === consultant.id}
                      onClick={() => toggleAvailability(consultant)}
                    >
                      {savingId === consultant.id && <Spinner className="size-3.5" />}
                      {consultant.isAvailable ? "Mark unavailable" : "Mark available"}
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </AppShell>
  );
}
