"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { AuthShell } from "@/components/auth-shell";
import { Spinner } from "@/components/ui/spinner";
import { useAppDispatch } from "@/store/hooks";
import { verifyEmail } from "@/features/auth/thunk";

function VerifyEmailStatus() {
  const dispatch = useAppDispatch();
  const token = useSearchParams().get("token") ?? "";
  const [status, setStatus] = useState<"loading" | "done" | "error">("loading");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      return;
    }
    dispatch(verifyEmail(token))
      .then((result) => {
        setStatus(verifyEmail.fulfilled.match(result) ? "done" : "error");
      })
      .catch(() => setStatus("error"));
  }, [token, dispatch]);

  if (status === "loading") {
    return (
      <div className="flex flex-col items-center gap-3 py-4">
        <Spinner className="size-8" />
        <p className="text-sm text-muted-foreground">Verifying your email…</p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="flex flex-col items-center gap-3 py-4 text-center">
        <AlertCircle className="size-10 text-destructive" />
        <p className="text-sm text-muted-foreground">
          That verification link is invalid or has expired.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3 py-4 text-center">
      <CheckCircle2 className="size-10 text-success" />
      <p className="text-sm text-muted-foreground">Your email is verified. You&apos;re all set.</p>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <AuthShell
      eyebrow="Security"
      heroTitle="One quick step."
      heroSubtitle="Verifying your email keeps your passport scans and financial documents yours alone."
      title="Email verification"
      subtitle=""
      footer={
        <Link href="/dashboard" className="font-medium text-accent hover:underline">
          Go to dashboard
        </Link>
      }
    >
      <Suspense fallback={<Spinner className="mx-auto" />}>
        <VerifyEmailStatus />
      </Suspense>
    </AuthShell>
  );
}
