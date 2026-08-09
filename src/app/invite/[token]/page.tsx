"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, GraduationCap, MailWarning, Users } from "lucide-react";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchInvitationByToken, acceptInvitation } from "@/features/invitations/thunk";

const PENDING_CONSULTANT_KEY = "studymate:pendingConsultantId";

export default function InvitePage() {
  const params = useParams<{ token: string }>();
  const token = params.token;
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { user, initialized } = useAppSelector((state) => state.auth);
  const { current: invitation, status } = useAppSelector((state) => state.invitations);
  const [accepting, setAccepting] = useState(false);

  useEffect(() => {
    dispatch(fetchInvitationByToken(token));
  }, [dispatch, token]);

  async function handleAccept() {
    setAccepting(true);
    const result = await dispatch(acceptInvitation(token));
    setAccepting(false);
    if (acceptInvitation.fulfilled.match(result)) {
      sessionStorage.setItem(PENDING_CONSULTANT_KEY, result.payload.consultantId);
      router.push("/onboarding");
    } else if (acceptInvitation.rejected.match(result)) {
      toast.error(result.error.message ?? "Couldn't accept the invitation. Please try again.");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-12">
      <div className="w-full max-w-md">
        <Card>
          <CardHeader className="items-center text-center">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
              <GraduationCap className="size-6" />
            </span>
            <CardTitle className="mt-3 text-xl">You&apos;ve been invited</CardTitle>
          </CardHeader>
          <CardContent>
            {status === "loading" && !invitation ? (
              <div className="flex justify-center py-8">
                <Spinner className="size-6" />
              </div>
            ) : !invitation ? (
              <div className="flex flex-col items-center gap-3 py-6 text-center">
                <MailWarning className="size-8 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  This invitation link isn&apos;t valid.
                </p>
                <Link href="/login" className={buttonVariants({ variant: "outline" })}>
                  Go to login
                </Link>
              </div>
            ) : invitation.expired || invitation.status !== "pending" ? (
              <div className="flex flex-col items-center gap-3 py-6 text-center">
                <MailWarning className="size-8 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  This invitation has expired or has already been used.
                </p>
                <Link href="/login" className={buttonVariants({ variant: "outline" })}>
                  Go to login
                </Link>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4 py-4 text-center">
                <Users className="size-8 text-accent" />
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">{invitation.consultantName}</span>{" "}
                  would like to help manage your study-abroad application on StudyMate AI.
                </p>
                <p className="text-xs text-muted-foreground">Invited email: {invitation.email}</p>

                {!initialized ? (
                  <Spinner className="size-5" />
                ) : user && user.email.toLowerCase() === invitation.email.toLowerCase() ? (
                  <Button size="lg" className="w-full" disabled={accepting} onClick={handleAccept}>
                    {accepting && <Spinner />}
                    <CheckCircle2 className="size-4" />
                    Accept invitation
                  </Button>
                ) : user ? (
                  <p className="text-xs text-warning">
                    You&apos;re logged in with a different email. Log out and sign in as{" "}
                    {invitation.email} to accept this invitation.
                  </p>
                ) : invitation.existingAccount ? (
                  <Link
                    href={`/login?from=${encodeURIComponent(`/invite/${token}`)}`}
                    className={cn(buttonVariants({ size: "lg" }), "w-full")}
                  >
                    Log in to accept
                  </Link>
                ) : (
                  <Link
                    href={`/register?invitationToken=${encodeURIComponent(token)}&email=${encodeURIComponent(invitation.email)}&consultantId=${encodeURIComponent(invitation.consultantId)}`}
                    className={cn(buttonVariants({ size: "lg" }), "w-full")}
                  >
                    Create your account
                  </Link>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
