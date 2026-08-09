"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { consultantsApi } from "@/features/consultants/services";
import type { ConsultantProfile } from "@/types";

export default function AdminConsultantsPage() {
  const [consultants, setConsultants] = useState<ConsultantProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);

  async function load() {
    const list = await consultantsApi.list({ includeUnavailable: true });
    setConsultants(list);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function toggleAvailability(consultant: ConsultantProfile) {
    setSavingId(consultant.id);
    try {
      await consultantsApi.update(consultant.id, { isAvailable: !consultant.isAvailable });
      await load();
      toast.success("Consultant updated");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Couldn't update the consultant");
    } finally {
      setSavingId(null);
    }
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold tracking-tight">Consultants</h1>
      <p className="mt-1 text-muted-foreground">All consultants on the platform.</p>

      <div className="mt-8 flex flex-col gap-3">
        {loading ? (
          <div className="flex justify-center py-16">
            <Spinner className="size-6" />
          </div>
        ) : consultants.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted-foreground">No consultants yet.</p>
        ) : (
          consultants.map((consultant) => (
            <Card key={consultant.id}>
              <CardContent className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-medium">{consultant.fullName}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{consultant.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {consultant.countries.map((c) => `${c.flagEmoji} ${c.name}`).join(" • ") ||
                      "No countries listed"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{consultant.studentsCount} Students</Badge>
                  {consultant.rating != null && (
                    <Badge variant="outline">⭐ {consultant.rating.toFixed(1)}</Badge>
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
                    {savingId === consultant.id && <Spinner />}
                    {consultant.isAvailable ? "Mark unavailable" : "Mark available"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
