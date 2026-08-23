"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { AuthShell } from "@/components/auth-shell";
import { EmailInput } from "@/components/email-input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { useAppDispatch } from "@/store/hooks";
import { forgotPassword } from "@/features/auth/thunk";
import { forgotPasswordSchema } from "@/lib/validation/auth.schema";
import { firstIssueMessage } from "@/lib/validation";

export default function ForgotPasswordPage() {
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "sent">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = forgotPasswordSchema.safeParse({ email });
    if (!parsed.success) {
      toast.error(firstIssueMessage(parsed.error));
      return;
    }
    setStatus("loading");
    const result = await dispatch(forgotPassword(parsed.data.email));
    if (forgotPassword.rejected.match(result)) {
      toast.error(
        result.error.message ?? "Something went wrong. Please try again.",
      );
      setStatus("idle");
      return;
    }
    setStatus("sent");
  }

  return (
    <AuthShell
      eyebrow="Account recovery"
      heroTitle="Locked out is a two-minute problem."
      heroSubtitle="We'll email you a reset link. Your documents and progress stay exactly where they were."
      title="Reset your password"
      subtitle="We'll email you a link to choose a new one"
      footer={
        <Link href="/login" className="font-medium text-accent hover:underline">
          Back to login
        </Link>
      }
    >
      {status === "sent" ? (
        <div className="flex flex-col items-center gap-3 py-4 text-center">
          <CheckCircle2 className="size-10 text-success" />
          <p className="text-sm text-muted-foreground">
            If <span className="font-medium text-foreground">{email}</span> is
            registered, a reset link is on its way.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email">Email</Label>
            <EmailInput
              id="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <Button
            type="submit"
            size="lg"
            disabled={status === "loading"}
            className="mt-2"
          >
            {status === "loading" && <Spinner />}
            Send reset link
          </Button>
        </form>
      )}
    </AuthShell>
  );
}
