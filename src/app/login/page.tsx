"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MailCheck } from "lucide-react";
import { toast } from "sonner";
import { AuthShell } from "@/components/auth-shell";
import { EmailInput } from "@/components/email-input";
import { PasswordInput } from "@/components/password-input";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { loginUser, resendLoginOtp, verifyLoginOtp } from "@/features/auth/thunk";
import { loginSchema, otpSchema } from "@/lib/validation/auth.schema";
import { firstIssueMessage } from "@/lib/validation";

function PasswordStep() {
  const dispatch = useAppDispatch();
  const { status } = useAppSelector((state) => state.auth);
  const justRegistered = useSearchParams().get("registered") === "1";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      toast.error(firstIssueMessage(parsed.error));
      return;
    }
    const result = await dispatch(loginUser(parsed.data));
    if (loginUser.rejected.match(result)) {
      toast.error(result.error.message ?? "Invalid email or password");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {justRegistered && (
        <div className="flex items-center gap-2 rounded-lg bg-success/10 px-3.5 py-2.5 text-sm text-success">
          <CheckCircle2 className="size-4 shrink-0" />
          Account created — log in to continue.
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="email">Email</Label>
        <EmailInput
          id="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <Label htmlFor="password">Password</Label>
          <Link href="/forgot-password" className="text-xs text-accent hover:underline">
            Don&apos;t remember your password?
          </Link>
        </div>
        <PasswordInput
          id="password"
          autoComplete="current-password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
        />
      </div>

      <Button type="submit" size="lg" disabled={status === "loading"} className="mt-2">
        {status === "loading" && <Spinner />}
        Continue
        {status !== "loading" && <ArrowRight className="size-4" />}
      </Button>
    </form>
  );
}

function OtpStep({ email }: { email: string }) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { status } = useAppSelector((state) => state.auth);
  const [code, setCode] = useState("");
  const [resent, setResent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = otpSchema.safeParse({ code });
    if (!parsed.success) {
      toast.error(firstIssueMessage(parsed.error));
      return;
    }
    const result = await dispatch(verifyLoginOtp({ email, code: parsed.data.code }));
    if (verifyLoginOtp.fulfilled.match(result)) {
      router.push(searchParams.get("from") ?? "/dashboard");
    } else if (verifyLoginOtp.rejected.match(result)) {
      toast.error(result.error.message ?? "Invalid or expired code");
    }
  }

  async function handleResend() {
    const result = await dispatch(resendLoginOtp(email));
    if (resendLoginOtp.rejected.match(result)) {
      toast.error(result.error.message ?? "Couldn't resend the code");
      return;
    }
    setResent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex items-center gap-2 rounded-lg bg-secondary px-3.5 py-2.5 text-sm text-muted-foreground">
        <MailCheck className="size-4 shrink-0" />
        Code sent to <span className="font-medium text-foreground">{email}</span>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="code">6-digit code</Label>
        <Input
          id="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          required
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
          placeholder="000000"
          className="text-center font-mono text-lg tracking-[0.5em]"
        />
      </div>

      <Button type="submit" size="lg" disabled={status === "loading" || code.length !== 6}>
        {status === "loading" && <Spinner />}
        Verify &amp; log in
      </Button>

      <button
        type="button"
        onClick={handleResend}
        className="text-center text-xs text-accent hover:underline"
      >
        {resent ? "Code resent — check your inbox" : "Didn't get it? Resend code"}
      </button>
    </form>
  );
}

function LoginFlow() {
  const pendingOtpEmail = useAppSelector((state) => state.auth.pendingOtpEmail);
  return pendingOtpEmail ? <OtpStep email={pendingOtpEmail} /> : <PasswordStep />;
}

export default function LoginPage() {
  return (
    <AuthShell
      tab="login"
      heroTitle="Welcome back to your study-abroad workspace."
      heroSubtitle="Pick up where you left off — your checklist, documents, and AI assistant are waiting."
      title="Log in"
      subtitle="Enter your details to continue"
    >
      <Suspense fallback={<Spinner className="mx-auto" />}>
        <LoginFlow />
      </Suspense>
    </AuthShell>
  );
}
