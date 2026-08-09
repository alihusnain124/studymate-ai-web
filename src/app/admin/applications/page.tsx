"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { applicationsApi } from "@/features/applications/services";
import { consultantsApi } from "@/features/consultants/services";
import { APPLICATION_STATUS_LABELS, DEGREE_LEVEL_LABELS, type Application, type ConsultantProfile } from "@/types";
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

  const currentConsultantName = application.consultant?.user?.fullName ?? "Self-managed";
  const changed = selected !== (application.consultantId ?? "");

  return (
    <Card>
      <CardContent className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium">
            {application.student?.user?.fullName ?? "Unknown student"}
          </p>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {application.country?.flagEmoji} {application.university?.name} —{" "}
            {application.program?.name} · {DEGREE_LEVEL_LABELS[application.degreeLevel]}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Current consultant: <span className="text-foreground">{currentConsultantName}</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={STATUS_VARIANT[application.status]}>
            {APPLICATION_STATUS_LABELS[application.status]}
          </Badge>
          <Select value={selected} onChange={(e) => setSelected(e.target.value)} className="w-48">
            <option value="">Self-managed</option>
            {consultants.map((c) => (
              <option key={c.id} value={c.id}>
                {c.fullName}
              </option>
            ))}
          </Select>
          <Button size="sm" disabled={!changed || saving} onClick={handleReassign}>
            {saving && <Spinner />}
            Save
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function AdminApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [consultants, setConsultants] = useState<ConsultantProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const [apps, consultantList] = await Promise.all([
        applicationsApi.list(),
        consultantsApi.list({ includeUnavailable: true }),
      ]);
      if (cancelled) return;
      setApplications(apps);
      setConsultants(consultantList);
      setLoading(false);
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  function handleReassigned(updated: Application) {
    setApplications((prev) => prev.map((app) => (app.id === updated.id ? updated : app)));
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold tracking-tight">Applications</h1>
      <p className="mt-1 text-muted-foreground">All applications across the platform.</p>

      <div className="mt-8 flex flex-col gap-3">
        {loading ? (
          <div className="flex justify-center py-16">
            <Spinner className="size-6" />
          </div>
        ) : applications.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted-foreground">No applications yet.</p>
        ) : (
          applications.map((application) => (
            <ApplicationRow
              key={application.id}
              application={application}
              consultants={consultants}
              onReassigned={handleReassigned}
            />
          ))
        )}
      </div>
    </div>
  );
}
