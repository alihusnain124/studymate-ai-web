"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FileStack,
  Gauge,
  Mail,
  MessagesSquare,
  Plus,
  UserPlus,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { StatCard } from "@/components/ui/stat-card";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchMyStudents } from "@/features/consultants/thunk";
import { createInvitation } from "@/features/invitations/thunk";
import { firstIssueMessage } from "@/lib/validation";
import { inviteStudentSchema } from "@/lib/validation/consultant.schema";
import { APPLICATION_STATUS_LABELS, DEGREE_LEVEL_LABELS } from "@/types";
import { STATUS_VARIANT } from "./status-variant";

export function ConsultantDashboard() {
  const dispatch = useAppDispatch();
  const { myStudents, myStudentsStatus } = useAppSelector((state) => state.consultants);
  const { items: applications } = useAppSelector((state) => state.applications);
  const { unread } = useAppSelector((state) => state.messages);

  const [showInviteForm, setShowInviteForm] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviting, setInviting] = useState(false);

  useEffect(() => {
    dispatch(fetchMyStudents());
  }, [dispatch]);

  async function handleInvite(event: React.FormEvent) {
    event.preventDefault();
    const parsed = inviteStudentSchema.safeParse({ email: inviteEmail });
    if (!parsed.success) {
      toast.error(firstIssueMessage(parsed.error));
      return;
    }

    setInviting(true);
    const result = await dispatch(createInvitation(parsed.data.email));
    setInviting(false);

    if (createInvitation.fulfilled.match(result)) {
      toast.success("Invitation sent", { description: parsed.data.email });
      setInviteEmail("");
      setShowInviteForm(false);
    } else {
      toast.error(result.error.message ?? "Couldn't send the invitation.");
    }
  }

  const totalUnread = unread.reduce((sum, item) => sum + item.unread, 0);
  const needsAttention = applications.filter((item) => item.readinessPercentage < 100).length;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Users} label="Students" value={myStudents.length} hint="Assigned to you" />
        <StatCard
          icon={FileStack}
          label="Applications"
          value={applications.length}
          hint="Across all students"
        />
        <StatCard
          icon={Gauge}
          label="In progress"
          value={needsAttention}
          hint="Below 100% readiness"
        />
        <StatCard
          icon={MessagesSquare}
          label="Unread"
          value={totalUnread}
          hint="Messages waiting on you"
        />
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between gap-4 space-y-0">
          <div>
            <CardTitle>My students</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">
              Documents, readiness and messages per application.
            </p>
          </div>
          <Button size="sm" onClick={() => setShowInviteForm((open) => !open)}>
            <Plus className="size-4" />
            Invite student
          </Button>
        </CardHeader>

        {showInviteForm && (
          <CardContent className="pb-0">
            <form
              onSubmit={handleInvite}
              className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 sm:flex-row sm:items-end"
            >
              <div className="flex flex-1 flex-col gap-1.5">
                <Label htmlFor="invite-email">Student email</Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="invite-email"
                    type="email"
                    className="pl-10"
                    value={inviteEmail}
                    onChange={(event) => setInviteEmail(event.target.value)}
                    placeholder="student@example.com"
                  />
                </div>
              </div>
              <Button type="submit" disabled={inviting}>
                {inviting ? <Spinner className="size-4" /> : <UserPlus className="size-4" />}
                Send invitation
              </Button>
            </form>
          </CardContent>
        )}

        <CardContent className={showInviteForm ? "pt-5" : undefined}>
          {myStudentsStatus === "loading" ? (
            <div className="flex flex-col gap-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <Skeleton key={index} className="h-24" />
              ))}
            </div>
          ) : myStudents.length === 0 ? (
            <EmptyState
              icon={Users}
              title="No students yet"
              description="Invite a student by email and they'll land straight in your workspace."
              action={
                <Button size="sm" onClick={() => setShowInviteForm(true)}>
                  <Plus className="size-4" />
                  Invite your first student
                </Button>
              }
            />
          ) : (
            <div className="flex flex-col gap-3">
              {myStudents.map((student) => (
                <div
                  key={student.studentId}
                  className="rounded-xl border border-border bg-surface/60 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-medium">{student.fullName}</p>
                      <p className="text-xs text-muted-foreground">{student.email}</p>
                    </div>
                    <Badge variant="outline">
                      {student.applications.length} application
                      {student.applications.length === 1 ? "" : "s"}
                    </Badge>
                  </div>

                  <div className="mt-3 flex flex-col gap-2">
                    {student.applications.map((application) => {
                      const unreadCount =
                        unread.find((item) => item.applicationId === application.id)?.unread ?? 0;
                      return (
                        <div
                          key={application.id}
                          className="rounded-lg border border-border bg-card p-3.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm">
                              {application.country?.flagEmoji} {application.university?.name}
                              <span className="text-muted-foreground">
                                {" "}
                                · {DEGREE_LEVEL_LABELS[application.degreeLevel]}
                              </span>
                            </p>
                            <Badge variant={STATUS_VARIANT[application.status]}>
                              {APPLICATION_STATUS_LABELS[application.status]}
                            </Badge>
                          </div>

                          <div className="mt-2.5 flex items-center gap-3">
                            <Progress value={application.readinessPercentage} className="h-1.5" />
                            <span className="text-xs tabular-nums text-muted-foreground">
                              {application.readinessPercentage}%
                            </span>
                          </div>

                          <div className="mt-3 flex items-center gap-4 text-xs">
                            <Link
                              href={`/applications/${application.id}/documents`}
                              className="flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-primary"
                            >
                              <FileStack className="size-3.5" />
                              Review documents
                            </Link>
                            <Link
                              href={`/applications/${application.id}/messages`}
                              className="flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-primary"
                            >
                              <MessagesSquare className="size-3.5" />
                              Messages
                              {unreadCount > 0 && (
                                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold text-destructive-foreground">
                                  {unreadCount}
                                </span>
                              )}
                            </Link>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
