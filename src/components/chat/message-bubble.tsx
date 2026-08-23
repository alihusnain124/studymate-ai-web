import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { ChatRole } from "@/types";

export function MessageBubble({
  role,
  content,
  pending,
}: {
  role: ChatRole;
  content: string;
  /** Draws the caret while the reply is still streaming. */
  pending?: boolean;
}) {
  const isAssistant = role === ChatRole.ASSISTANT;

  return (
    <div className={cn("flex gap-3", isAssistant ? "justify-start" : "justify-end")}>
      {isAssistant && (
        <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-muted-foreground">
          <Sparkles className="size-3.5" />
        </span>
      )}
      <div
        className={cn(
          // Claude answers in plain text with lists — keep its line breaks.
          "max-w-[52rem] rounded-xl px-4 py-3 text-[13.5px] leading-relaxed whitespace-pre-wrap",
          isAssistant
            ? "rounded-tl-sm border border-border bg-card"
            : "rounded-tr-sm bg-primary text-primary-foreground",
        )}
      >
        {content}
        {pending && (
          <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse rounded-xs bg-current" />
        )}
      </div>
    </div>
  );
}
