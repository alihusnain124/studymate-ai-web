"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Briefcase, GraduationCap, User } from "lucide-react";
import { toast } from "sonner";
import { AuthShell } from "@/components/auth-shell";
import { EmailInput } from "@/components/email-input";
import { PasswordInput } from "@/components/password-input";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { registerUser } from "@/features/auth/thunk";
import { registerSchema } from "@/lib/validation/auth.schema";
import { firstIssueMessage } from "@/lib/validation";

const PENDING_CONSULTANT_KEY = "studymate:pendingConsultantId";

function RegisterForm() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { status } = useAppSelector((state) => state.auth);

  const invitationToken = searchParams.get("invitationToken") ?? undefined;
  const invitedConsultantId = searchParams.get("consultantId") ?? undefined;

  const [role, setRole] = useState<"student" | "consultant">("student");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState(searchParams.get("email") ?? "");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (invitationToken) {
      setRole("student");
    }
  }, [invitationToken]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = registerSchema.safeParse({ email, password, fullName, role, invitationToken });
    if (!parsed.success) {
      toast.error(firstIssueMessage(parsed.error));
      return;
    }
    const result = await dispatch(registerUser(parsed.data));
    if (registerUser.fulfilled.match(result)) {
      if (invitedConsultantId) {
        sessionStorage.setItem(PENDING_CONSULTANT_KEY, invitedConsultantId);
      }
      // Login is a separate password + emailed-OTP flow now, so registering
      // doesn't start a session — send them to log in.
      router.push("/login?registered=1");
    } else if (registerUser.rejected.match(result)) {
      toast.error(result.error.message ?? "Could not create your account");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {invitationToken ? (
        <div className="rounded-lg border border-border bg-surface px-3.5 py-2.5 text-[13px] leading-relaxed text-muted-foreground">
          You&apos;ve been invited to work with a consultant — create your student account to
          continue.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setRole("student")}
            className={cn(
              "flex flex-col items-center gap-1.5 rounded-lg border px-3 py-3 text-sm transition-colors",
              role === "student"
                ? "border-foreground bg-secondary/60 text-foreground"
                : "border-border text-muted-foreground hover:border-border-strong",
            )}
          >
            <GraduationCap className="size-5" />
            Student
          </button>
          <button
            type="button"
            onClick={() => setRole("consultant")}
            className={cn(
              "flex flex-col items-center gap-1.5 rounded-lg border px-3 py-3 text-sm transition-colors",
              role === "consultant"
                ? "border-foreground bg-secondary/60 text-foreground"
                : "border-border text-muted-foreground hover:border-border-strong",
            )}
          >
            <Briefcase className="size-5" />
            Consultant
          </button>
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="fullName">Full name</Label>
        <div className="relative">
          <User className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="fullName"
            required
            className="pl-10"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Jane Doe"
          />
        </div>
      </div>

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
        <Label htmlFor="password">Password</Label>
        <PasswordInput
          id="password"
          autoComplete="new-password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="At least 8 characters"
        />
      </div>

      <Button type="submit" size="lg" disabled={status === "loading"} className="mt-2">
        {status === "loading" && <Spinner />}
        Create account
        {status !== "loading" && <ArrowRight className="size-4" />}
      </Button>

      <p className="text-xs leading-relaxed text-muted-foreground">
        By creating an account you agree to our{" "}
        <Link href="/terms" className="underline underline-offset-4 hover:text-foreground">
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="underline underline-offset-4 hover:text-foreground">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}

export default function RegisterPage() {
  return (
    <AuthShell
      eyebrow="Get started"
      heroTitle="Know exactly what your application still needs."
      heroSubtitle="A checklist built for your degree and destination, reviewed as you upload."
      title="Create your account"
      subtitle="Free to get started"
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-foreground underline underline-offset-4">
            Log in
          </Link>
        </>
      }
    >
      <Suspense fallback={<Spinner className="mx-auto" />}>
        <RegisterForm />
      </Suspense>
    </AuthShell>
  );
}
