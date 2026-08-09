"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { usersApi } from "@/features/users/services";
import type { AuthUser } from "@/types";

export default function AdminStudentsPage() {
  const [students, setStudents] = useState<AuthUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    usersApi.list("student").then((list) => {
      if (!cancelled) {
        setStudents(list);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      <h1 className="font-display text-2xl font-bold tracking-tight">Students</h1>
      <p className="mt-1 text-muted-foreground">All student accounts on the platform.</p>

      <div className="mt-8 flex flex-col gap-3">
        {loading ? (
          <div className="flex justify-center py-16">
            <Spinner className="size-6" />
          </div>
        ) : students.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted-foreground">No students yet.</p>
        ) : (
          students.map((student) => (
            <Card key={student.id}>
              <CardContent className="flex items-center justify-between py-4">
                <div>
                  <p className="font-medium">{student.fullName}</p>
                  <p className="text-sm text-muted-foreground">{student.email}</p>
                </div>
                <Badge variant={student.isEmailVerified ? "success" : "warning"}>
                  {student.isEmailVerified ? "Verified" : "Unverified"}
                </Badge>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
