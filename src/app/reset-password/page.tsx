"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { AuthShell } from "@/components/auth-shell";
import { Button } from "@/components/ui/button";
import { PasswordInput } from "@/components/password-input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { resetPassword } from "@/features/auth/thunk";
import { useAppDispatch } from "@/store/hooks";
import { resetPasswordSchema } from "@/lib/validation/auth.schema";
import { firstIssueMessage } from "@/lib/validation";

function ResetPasswordForm() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const token = useSearchParams().get("token") ?? "";

  const [newPassword, setNewPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = resetPasswordSchema.safeParse({ newPassword });
    if (!parsed.success) {
      toast.error(firstIssueMessage(parsed.error));
      return;
    }
    setStatus("loading");
    const result = await dispatch(
      resetPassword({ token, newPassword: parsed.data.newPassword }),
    );
    if (resetPassword.fulfilled.match(result)) {
      setStatus("done");
    } else if (resetPassword.rejected.match(result)) {
      toast.error(
        result.error.message ?? "That link is invalid or has expired.",
      );
      setStatus("idle");
    }
  }

  useEffect(() => {
    if (!token) {
      toast.error(
        "This reset link is missing its token. Request a new one from the forgot-password page.",
      );
    }
  }, [token]);

  if (!token) {
    return (
      <Button
        size="lg"
        className="w-full"
        onClick={() => router.push("/forgot-password")}
      >
        Request a new link
      </Button>
    );
  }

  if (status === "done") {
    return (
      <div className="flex flex-col items-center gap-3 py-4 text-center">
        <CheckCircle2 className="size-10 text-success" />
        <p className="text-sm text-muted-foreground">
          Your password has been updated.
        </p>
        <Button
          size="lg"
          className="mt-2 w-full"
          onClick={() => router.push("/login")}
        >
          Go to login
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="newPassword">New password</Label>
        <PasswordInput
          id="newPassword"
          required
          minLength={8}
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="At least 8 characters"
        />
      </div>
      <Button
        type="submit"
        size="lg"
        disabled={status === "loading"}
        className="mt-2"
      >
        {status === "loading" && <Spinner />}
        Update password
      </Button>
    </form>
  );
}

export default function ResetPasswordPage() {
  return (
    <AuthShell
      eyebrow="Account recovery"
      heroTitle="Pick a new password."
      heroSubtitle="Choose something you haven't used elsewhere — this account holds your identity documents."
      title="Set a new password"
      subtitle="Choose something you haven't used before"
      footer={
        <Link href="/login" className="font-medium text-accent hover:underline">
          Back to login
        </Link>
      }
    >
      <Suspense fallback={<Spinner className="mx-auto" />}>
        <ResetPasswordForm />
      </Suspense>
    </AuthShell>
  );
}
