"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Plus, SendHorizontal, Sparkles, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { BrandedLoader } from "@/components/branded-loader";
import { MessageBubble } from "@/components/chat/message-bubble";
import { AppShell } from "@/components/shell/app-shell";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { chatApi } from "@/features/chat/services";
import {
  conversationCleared,
  messageSent,
  replyCompleted,
  replyDeltaReceived,
  replyFailed,
} from "@/features/chat/slice";
import {
  createConversation,
  deleteConversation,
  fetchConversation,
  fetchConversations,
} from "@/features/chat/thunk";
import { ChatRole } from "@/types";

const SUGGESTIONS = [
  { title: "What am I missing?", prompt: "What documents am I still missing for my application?" },
  {
    title: "Write a stronger SOP",
    prompt: "How do I write a strong statement of purpose for my program?",
  },
  {
    title: "Visa process",
    prompt: "What does the student visa process look like for my destination, step by step?",
  },
  {
    title: "Proof of funds",
    prompt: "How much money do I need to show as proof of funds, and in what form?",
  },
];

function ChatWorkspace() {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const applicationId = searchParams.get("application") ?? undefined;

  const { user } = useAppSelector((state) => state.auth);
  const { conversations, current, messages, streamingReply, status } = useAppSelector(
    (state) => state.chat,
  );

  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const scrollAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (user) dispatch(fetchConversations());
  }, [user, dispatch]);

  useEffect(() => {
    scrollAnchorRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, streamingReply]);

  async function handleNewChat() {
    dispatch(conversationCleared());
    const result = await dispatch(createConversation(applicationId));
    if (createConversation.rejected.match(result)) {
      toast.error(result.error.message ?? "Couldn't start a new chat.");
    }
  }

  async function send(content: string) {
    const question = content.trim();
    if (!question || sending) return;

    // The first message of a session has no conversation yet.
    let conversationId = current?.id;
    if (!conversationId) {
      const created = await dispatch(createConversation(applicationId));
      if (!createConversation.fulfilled.match(created)) {
        toast.error("Couldn't start a new chat.");
        return;
      }
      conversationId = created.payload.id;
    }

    setDraft("");
    setSending(true);
    dispatch(messageSent({ conversationId, content: question }));

    try {
      for await (const event of chatApi.streamMessage(conversationId, question)) {
        if (event.type === "delta") {
          dispatch(replyDeltaReceived(event.text));
        } else if (event.type === "done") {
          dispatch(
            replyCompleted({
              id: event.message.id,
              conversationId,
              role: ChatRole.ASSISTANT,
              content: event.message.content,
              createdAt: event.message.createdAt,
              updatedAt: event.message.createdAt,
            }),
          );
        } else {
          dispatch(replyFailed(event.message));
          toast.error(event.message);
        }
      }
      // Titles are generated server-side from the first question.
      dispatch(fetchConversations());
    } catch (error) {
      const message = error instanceof Error ? error.message : "The assistant is unavailable.";
      dispatch(replyFailed(message));
      toast.error(message);
    } finally {
      setSending(false);
    }
  }

  const isEmpty = messages.length === 0 && streamingReply === null;

  return (
    <AppShell
      title="AI assistant"
      description={
        applicationId ? "Grounded in your application and documents" : "Study-abroad questions"
      }
      actions={
        <Button size="sm" variant="outline" onClick={handleNewChat}>
          <Plus className="size-4" />
          New chat
        </Button>
      }
      flush
    >
      <div className="grid h-[calc(100vh-4rem)] grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)]">
        {/* ---- Conversation list ---- */}
        <aside className="hidden flex-col overflow-y-auto border-r border-border p-3 lg:flex">
          <p className="px-2 pt-1 pb-2 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
            History
          </p>
          {conversations.length === 0 ? (
            <p className="px-2 text-xs text-muted-foreground">
              Your past chats will show up here.
            </p>
          ) : (
            <div className="flex flex-col gap-0.5">
              {conversations.map((conversation) => (
                <div
                  key={conversation.id}
                  className={cn(
                    "group flex items-center gap-1 rounded-lg px-2 transition-colors",
                    current?.id === conversation.id
                      ? "bg-primary/12 text-primary"
                      : "hover:bg-secondary",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => void dispatch(fetchConversation(conversation.id))}
                    className="flex-1 truncate py-2 text-left text-sm"
                    title={conversation.title}
                  >
                    {conversation.title}
                  </button>
                  <button
                    type="button"
                    onClick={() => void dispatch(deleteConversation(conversation.id))}
                    title="Delete chat"
                    className="text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </aside>

        {/* ---- Thread ---- */}
        <div className="flex min-w-0 flex-col">
          <div className="flex-1 overflow-y-auto px-5 py-6 lg:px-8">
            {status === "loading" ? (
              <div className="flex justify-center py-20">
                <Spinner className="size-5 text-muted-foreground" />
              </div>
            ) : isEmpty ? (
              <div className="mx-auto flex max-w-3xl flex-col items-center py-14 text-center">
                <Sparkles className="size-5 text-muted-foreground" />
                <h2 className="mt-4 font-display text-2xl">
                  Ask anything about your application
                </h2>
                <p className="mt-2 max-w-md text-sm text-muted-foreground">
                  {applicationId
                    ? "This chat already knows your destination, program, and which documents are outstanding."
                    : "Documents, visas, deadlines, funding — start with one of these."}
                </p>
                <div className="mt-8 grid w-full gap-3 sm:grid-cols-2">
                  {SUGGESTIONS.map((suggestion) => (
                    <button
                      key={suggestion.title}
                      type="button"
                      onClick={() => send(suggestion.prompt)}
                      className="rounded-lg border border-border bg-card p-4 text-left transition-colors hover:border-border-strong hover:bg-secondary/40"
                    >
                      <span className="block text-sm font-medium">{suggestion.title}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                        {suggestion.prompt}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mx-auto flex max-w-4xl flex-col gap-5">
                {messages.map((message) => (
                  <MessageBubble key={message.id} role={message.role} content={message.content} />
                ))}
                {streamingReply !== null && (
                  <MessageBubble
                    role={ChatRole.ASSISTANT}
                    content={streamingReply || "Thinking…"}
                    pending
                  />
                )}
                <div ref={scrollAnchorRef} />
              </div>
            )}
          </div>

          {/* ---- Composer ---- */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              void send(draft);
            }}
            className="border-t border-border bg-background/85 px-5 py-4 backdrop-blur-xl lg:px-8"
          >
            <div className="mx-auto flex max-w-4xl items-end gap-2">
              <Textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    void send(draft);
                  }
                }}
                rows={1}
                maxLength={4000}
                placeholder="Ask about documents, visas, deadlines…"
                className="max-h-40 min-h-11 py-3"
              />
              <Button type="submit" size="lg" disabled={sending || !draft.trim()}>
                {sending ? <Spinner className="size-4" /> : <SendHorizontal className="size-4" />}
                <span className="hidden sm:inline">Send</span>
              </Button>
            </div>
            <p className="mx-auto mt-2 max-w-4xl text-[11px] text-muted-foreground">
              Enter to send · Shift+Enter for a new line. Verify visa rules with the official
              source.
            </p>
          </form>
        </div>
      </div>
    </AppShell>
  );
}

export default function ChatPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <BrandedLoader />
        </div>
      }
    >
      <ChatWorkspace />
    </Suspense>
  );
}
