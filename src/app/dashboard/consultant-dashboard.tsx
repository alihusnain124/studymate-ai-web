"use client";

import { useEffect, useState } from "react";
import {
  FileText,
  ListChecks,
  Mail,
  MessageCircleMore,
  Plus,
  UploadCloud,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchMyStudents } from "@/features/consultants/thunk";
import { createInvitation } from "@/features/invitations/thunk";
import { inviteStudentSchema } from "@/lib/validation/consultant.schema";
import { firstIssueMessage } from "@/lib/validation";
import { APPLICATION_STATUS_LABELS, DEGREE_LEVEL_LABELS } from "@/types";
import { STATUS_VARIANT } from "./status-variant";

const DISABLED_ACTIONS = [
  { label: "Documents", icon: UploadCloud },
  { label: "Activity", icon: ListChecks },
  { label: "AI Review", icon: MessageCircleMore },
  { label: "Requirements", icon: FileText },
];

export function ConsultantDashboard() {
  const dispatch = useAppDispatch();
  const { myStudents, myStudentsStatus } = useAppSelector((state) => state.consultants);
  const { items: applications, status: applicationsStatus } = useAppSelector(
    (state) => state.applications,
  );

  const [showInviteForm, setShowInviteForm] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviting, setInviting] = useState(false);

  useEffect(() => {
    dispatch(fetchMyStudents());
  }, [dispatch]);

  async function handleInvite(e: React.FormEvent) {
    e.preventDefault();
    const parsed = inviteStudentSchema.safeParse({ email: inviteEmail });
    if (!parsed.success) {
      toast.error(firstIssueMessage(parsed.error));
      return;
    }
    setInviting(true);
    const result = await dispatch(createInvitation(parsed.data.email));
    setInviting(false);
    if (createInvitation.fulfilled.match(result)) {
      toast.success(`Invitation sent to ${parsed.data.email}`);
      setInviteEmail("");
      setShowInviteForm(false);
    } else if (createInvitation.rejected.match(result)) {
      toast.error(result.error.message ?? "Couldn't send the invitation. Please try again.");
    }
  }

  return (
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Overview
      </p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Card>
          <CardContent className="py-5">
            <p className="text-2xl font-bold tabular-nums">{myStudents.length}</p>
            <p className="text-xs text-muted-foreground">My Students</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-5">
            <p className="text-2xl font-bold tabular-nums">{applications.length}</p>
            <p className="text-xs text-muted-foreground">Assigned Applications</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex flex-col items-start justify-center gap-2 py-5">
            <Button size="sm" variant="outline" onClick={() => setShowInviteForm((v) => !v)}>
              <Plus className="size-4" />
              Add Student
            </Button>
          </CardContent>
        </Card>
      </div>

      {showInviteForm && (
        <Card className="mt-4">
          <CardHeader>
            <CardTitle className="text-base">Invite a student</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleInvite} className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="flex flex-1 flex-col gap-1.5">
                <Label htmlFor="invite-email">Student email</Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="invite-email"
                    type="email"
                    className="pl-10"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="student@example.com"
                  />
                </div>
              </div>
              <Button type="submit" disabled={inviting}>
                {inviting && <Spinner />}
                Send invitation
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="mt-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          My Students
        </p>
        {myStudentsStatus === "loading" ? (
          <Spinner className="size-6" />
        ) : myStudents.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center gap-2 py-10 text-center">
              <Users className="size-8 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                No students assigned to you yet. Invite one to get started.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="flex flex-col gap-3">
            {myStudents.map((student) => (
              <Card key={student.studentId}>
                <CardHeader className="flex-row items-center justify-between space-y-0">
                  <div>
                    <CardTitle className="text-base">{student.fullName}</CardTitle>
                    <p className="text-xs text-muted-foreground">{student.email}</p>
                  </div>
                  <Badge variant="outline">
                    {student.applications.length} application
                    {student.applications.length === 1 ? "" : "s"}
                  </Badge>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                  {student.applications.map((app) => (
                    <div
                      key={app.id}
                      className="flex items-center justify-between rounded-lg border border-border px-3.5 py-2.5 text-sm"
                    >
                      <span>
                        {app.country?.flagEmoji} {app.university?.name} —{" "}
                        {DEGREE_LEVEL_LABELS[app.degreeLevel]}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="text-xs tabular-nums text-muted-foreground">
                          {app.readinessPercentage}%
                        </span>
                        <Badge variant={STATUS_VARIANT[app.status]}>
                          {APPLICATION_STATUS_LABELS[app.status]}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {applicationsStatus === "loading" && applications.length === 0 && (
        <div className="mt-8">
          <Spinner className="size-6" />
        </div>
      )}

      <div className="mt-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Quick actions
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {DISABLED_ACTIONS.map(({ label, icon: Icon }) => (
            <button
              key={label}
              type="button"
              disabled
              title="Coming in a future phase"
              className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card px-4 py-5 text-sm text-muted-foreground opacity-60"
            >
              <Icon className="size-5" />
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
