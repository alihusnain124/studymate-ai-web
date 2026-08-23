"use client";

import { useEffect, useState } from "react";
import { Users } from "lucide-react";
import { AppShell } from "@/components/shell/app-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { UserAvatar } from "@/components/user-avatar";
import { usersApi } from "@/features/users/services";
import type { AuthUser } from "@/types";

export default function AdminStudentsPage() {
  const [students, setStudents] = useState<AuthUser[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    usersApi.list("student").then((list) => {
      if (!cancelled) setStudents(list);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <AppShell
      title="Students"
      description={students ? `${students.length} accounts` : "All student accounts"}
    >
      <Card>
        <CardContent className="p-0">
          {!students ? (
            <div className="flex flex-col">
              {Array.from({ length: 5 }).map((_, index) => (
                <Skeleton key={index} className="h-16 rounded-none" />
              ))}
            </div>
          ) : students.length === 0 ? (
            <EmptyState icon={Users} title="No students yet" />
          ) : (
            <ul className="divide-y divide-border">
              {students.map((student) => (
                <li key={student.id} className="flex items-center gap-4 px-5 py-4">
                  <UserAvatar avatarUrl={student.avatarUrl} fullName={student.fullName} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{student.fullName}</p>
                    <p className="truncate text-xs text-muted-foreground">{student.email}</p>
                  </div>
                  <Badge variant={student.isEmailVerified ? "success" : "warning"}>
                    {student.isEmailVerified ? "Verified" : "Unverified"}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </AppShell>
  );
}
