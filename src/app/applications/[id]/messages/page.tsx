"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FileStack, MessagesSquare, SendHorizontal } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/shell/app-shell";
import { buttonVariants } from "@/components/ui/button";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Textarea } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { UserAvatar } from "@/components/user-avatar";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { messagesApi } from "@/features/messages/services";
import { messageReceived, threadCleared } from "@/features/messages/slice";
import { fetchMessages, markThreadRead, sendMessage } from "@/features/messages/thunk";
import { UserRole, type ApplicationMessage } from "@/types";

function formatTime(iso: string): string {
  return new Date(iso).toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Groups consecutive messages from the same sender under one timestamp. */
function isSameGroup(current: ApplicationMessage, previous?: ApplicationMessage): boolean {
  if (!previous || previous.senderId !== current.senderId) return false;
  const gap = new Date(current.createdAt).getTime() - new Date(previous.createdAt).getTime();
  return gap < 5 * 60 * 1000;
}

export default function MessagesPage() {
  const params = useParams<{ id: string }>();
  const applicationId = params.id;
  const dispatch = useAppDispatch();

  const { user } = useAppSelector((state) => state.auth);
  const { items: applications } = useAppSelector((state) => state.applications);
  const { items: messages, status, error } = useAppSelector((state) => state.messages);

  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const scrollAnchorRef = useRef<HTMLDivElement>(null);

  const application = applications.find((item) => item.id === applicationId);

  useEffect(() => {
    if (!user) return;
    dispatch(fetchMessages(applicationId));
    dispatch(markThreadRead(applicationId));
    return () => void dispatch(threadCleared());
  }, [user, applicationId, dispatch]);

  // Live feed — no polling.
  useEffect(() => {
    if (!user) return;

    const source = messagesApi.openStream(applicationId);
    source.onmessage = (event) => {
      const message = JSON.parse(event.data) as ApplicationMessage;
      dispatch(messageReceived(message));
      if (message.senderId !== user.id) {
        dispatch(markThreadRead(applicationId));
      }
    };

    return () => source.close();
  }, [user, applicationId, dispatch]);

  useEffect(() => {
    scrollAnchorRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  async function handleSend() {
    const content = draft.trim();
    if (!content || sending) return;

    setSending(true);
    const result = await dispatch(sendMessage({ applicationId, content }));
    setSending(false);

    if (sendMessage.fulfilled.match(result)) {
      setDraft("");
    } else {
      toast.error(result.error.message ?? "Couldn't send that message.");
    }
  }

  const counterpart =
    user?.role === UserRole.STUDENT
      ? (application?.consultant?.user?.fullName ?? "your consultant")
      : (application?.student?.user?.fullName ?? "your student");

  return (
    <AppShell
      title="Messages"
      description={
        application?.university?.name
          ? `${counterpart} · ${application.university.name}`
          : counterpart
      }
      actions={
        <Link
          href={`/applications/${applicationId}/documents`}
          className={cn(buttonVariants({ variant: "outline", size: "sm" }), "hidden sm:inline-flex")}
        >
          <FileStack className="size-4" />
          Documents
        </Link>
      }
      flush
    >
      <div className="flex h-[calc(100vh-4rem)] flex-col">
        <div className="flex-1 overflow-y-auto px-5 py-6 lg:px-8">
          <div className="mx-auto flex max-w-3xl flex-col gap-1">
            {status === "loading" && messages.length === 0 ? (
              <div className="flex flex-col gap-3">
                {Array.from({ length: 4 }).map((_, index) => (
                  <Skeleton key={index} className={cn("h-14", index % 2 ? "ml-auto w-2/3" : "w-1/2")} />
                ))}
              </div>
            ) : status === "failed" ? (
              <p className="py-10 text-center text-sm text-destructive">{error}</p>
            ) : messages.length === 0 ? (
              <EmptyState
                icon={MessagesSquare}
                title="No messages yet"
                description={`Ask ${counterpart} anything about this application — they see your documents too.`}
              />
            ) : (
              messages.map((message, index) => {
                const mine = message.senderId === user?.id;
                const grouped = isSameGroup(message, messages[index - 1]);
                return (
                  <div
                    key={message.id}
                    className={cn(
                      "flex items-end gap-2",
                      mine ? "justify-end" : "justify-start",
                      grouped ? "mt-0.5" : "mt-4",
                    )}
                  >
                    {!mine &&
                      (grouped ? (
                        <span className="size-8 shrink-0" />
                      ) : (
                        <UserAvatar avatarUrl={message.sender.avatarUrl} className="size-8" />
                      ))}
                    <div className={cn("max-w-[34rem]", mine && "text-right")}>
                      <div
                        className={cn(
                          "inline-block rounded-xl px-4 py-2.5 text-left text-[13.5px] leading-relaxed whitespace-pre-wrap",
                          mine
                            ? "rounded-br-sm bg-primary text-primary-foreground"
                            : "rounded-bl-sm border border-border bg-card",
                        )}
                      >
                        {message.content}
                      </div>
                      {!grouped && (
                        <p className="mt-1 text-[11px] text-muted-foreground">
                          {mine ? "You" : message.sender.fullName} ·{" "}
                          {formatTime(message.createdAt)}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })
            )}
            <div ref={scrollAnchorRef} />
          </div>
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            void handleSend();
          }}
          className="border-t border-border bg-background/85 px-5 py-4 backdrop-blur-xl lg:px-8"
        >
          <div className="mx-auto flex max-w-3xl items-end gap-2">
            <Textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void handleSend();
                }
              }}
              rows={1}
              maxLength={4000}
              placeholder={`Message ${counterpart}…`}
              className="max-h-40 min-h-11 py-3"
            />
            <Button type="submit" size="lg" disabled={sending || !draft.trim()}>
              {sending ? <Spinner className="size-4" /> : <SendHorizontal className="size-4" />}
              <span className="hidden sm:inline">Send</span>
            </Button>
          </div>
        </form>
      </div>
    </AppShell>
  );
}
