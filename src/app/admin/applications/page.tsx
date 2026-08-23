"use client";

import { useEffect, useState } from "react";
import { FileStack } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/shell/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Progress } from "@/components/ui/progress";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { applicationsApi } from "@/features/applications/services";
import { consultantsApi } from "@/features/consultants/services";
import {
  APPLICATION_STATUS_LABELS,
  DEGREE_LEVEL_LABELS,
  type Application,
  type ConsultantProfile,
} from "@/types";
import { STATUS_VARIANT } from "@/app/dashboard/status-variant";

function ApplicationRow({
  application,
  consultants,
  onReassigned,
}: {
  application: Application;
  consultants: ConsultantProfile[];
  onReassigned: (updated: Application) => void;
}) {
  const [selected, setSelected] = useState(application.consultantId ?? "");
  const [saving, setSaving] = useState(false);

  async function handleReassign() {
    setSaving(true);
    try {
      const updated = await applicationsApi.assignConsultant(application.id, selected || null);
      onReassigned(updated);
      toast.success("Consultant updated");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Couldn't update the consultant");
    } finally {
      setSaving(false);
    }
  }

  const changed = selected !== (application.consultantId ?? "");

  return (
    <li className="flex flex-col gap-4 px-5 py-4 xl:flex-row xl:items-center xl:justify-between">
      <div className="min-w-0 xl:flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-medium">
            {application.student?.user?.fullName ?? "Unknown student"}
          </p>
          <Badge variant={STATUS_VARIANT[application.status]}>
            {APPLICATION_STATUS_LABELS[application.status]}
          </Badge>
        </div>
        <p className="mt-1 truncate text-xs text-muted-foreground">
          {application.country?.flagEmoji} {application.university?.name} ·{" "}
          {application.program?.name} · {DEGREE_LEVEL_LABELS[application.degreeLevel]}
        </p>
        <div className="mt-2 flex max-w-64 items-center gap-2">
          <Progress value={application.readinessPercentage} />
          <span className="text-xs tabular-nums text-muted-foreground">
            {application.readinessPercentage}%
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Select
          value={selected}
          onChange={(event) => setSelected(event.target.value)}
          className="w-52"
        >
          <option value="">Self-managed</option>
          {consultants.map((consultant) => (
            <option key={consultant.id} value={consultant.id}>
              {consultant.fullName}
            </option>
          ))}
        </Select>
        <Button size="sm" disabled={!changed || saving} onClick={handleReassign}>
          {saving && <Spinner className="size-3.5" />}
          Save
        </Button>
      </div>
    </li>
  );
}

export default function AdminApplicationsPage() {
  const [applications, setApplications] = useState<Application[] | null>(null);
  const [consultants, setConsultants] = useState<ConsultantProfile[]>([]);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const [list, consultantList] = await Promise.all([
        applicationsApi.list(),
        consultantsApi.list({ includeUnavailable: true }),
      ]);
      if (cancelled) return;
      setApplications(list);
      setConsultants(consultantList);
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <AppShell
      title="Applications"
      description={
        applications ? `${applications.length} across the platform` : "All applications"
      }
    >
      <Card>
        <CardContent className="p-0">
          {!applications ? (
            <div className="flex flex-col">
              {Array.from({ length: 5 }).map((_, index) => (
                <Skeleton key={index} className="h-24 rounded-none" />
              ))}
            </div>
          ) : applications.length === 0 ? (
            <EmptyState icon={FileStack} title="No applications yet" />
          ) : (
            <ul className="divide-y divide-border">
              {applications.map((application) => (
                <ApplicationRow
                  key={application.id}
                  application={application}
                  consultants={consultants}
                  onReassigned={(updated) =>
                    setApplications(
                      (previous) =>
                        previous?.map((item) => (item.id === updated.id ? updated : item)) ?? null,
                    )
                  }
                />
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </AppShell>
  );
}
