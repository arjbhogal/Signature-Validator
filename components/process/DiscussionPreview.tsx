import { MessageSquareQuote, Send } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type ThreadMessage = {
  id: string;
  author: string;
  initials: string;
  tone: string;
  time: string;
  body: string;
  /** Own messages sit on the right, like a chat transcript. */
  own?: boolean;
};

/**
 * Static mock of the threaded-discussion idea described in section 3. It is
 * deliberately non-interactive — a picture of the feature, not the feature.
 */
const THREAD: ThreadMessage[] = [
  {
    id: "msg-01",
    author: "Anna Reiter",
    initials: "AR",
    tone: "bg-brand-soft text-brand",
    time: "10:12",
    body: "Signature 02 is an advanced signature, not a qualified one. Does that still satisfy the clause we agreed on?",
  },
  {
    id: "msg-02",
    author: "You",
    initials: "SW",
    tone: "bg-violet-soft text-violet",
    time: "10:20",
    body: "It does — the clause only requires QES for the grantor. I have attached the notary's confirmation to this thread.",
    own: true,
  },
  {
    id: "msg-03",
    author: "Lukas Weber",
    initials: "LW",
    tone: "bg-success-soft text-success",
    time: "10:26",
    body: "Understood, that resolves it from our side.",
  },
];

export function DiscussionPreview() {
  return (
    <Card className="overflow-hidden">
      {/* The anchor that a thread would hang off — a Confluence-style
          inline comment attached to one signature row. */}
      <div className="flex items-start gap-3 border-b border-border bg-muted/50 px-4 py-3 sm:px-5">
        <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-card text-muted-foreground ring-1 ring-border">
          <MessageSquareQuote className="size-3.5" aria-hidden />
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-medium text-foreground">
            Signature 02 · Advanced electronic signature
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Thread anchored to a signature row
          </p>
        </div>

        <Badge variant="neutral" className="shrink-0">
          3 replies
        </Badge>
      </div>

      <ol className="flex flex-col gap-4 px-4 py-4 sm:px-5 sm:py-5">
        {THREAD.map((message) => (
          <li
            key={message.id}
            className={cn(
              "flex items-end gap-2.5",
              message.own && "flex-row-reverse"
            )}
          >
            <Avatar className="size-7 shrink-0">
              <AvatarFallback className={message.tone}>
                {message.initials}
              </AvatarFallback>
            </Avatar>

            <div className={cn("min-w-0 max-w-[80%]", message.own && "text-right")}>
              <p className="px-1 text-[11px] text-muted-foreground">
                <span className="font-medium text-foreground">
                  {message.author}
                </span>{" "}
                · {message.time}
              </p>

              <p
                className={cn(
                  "mt-1 rounded-xl px-3.5 py-2.5 text-left text-[13px] leading-relaxed",
                  message.own
                    ? "rounded-br-sm bg-primary text-primary-foreground"
                    : "rounded-bl-sm bg-muted text-foreground"
                )}
              >
                {message.body}
              </p>
            </div>
          </li>
        ))}
      </ol>

      {/* Composer shell, shown disabled so the mock cannot be mistaken for a
          working input. */}
      <div className="flex items-center gap-2 border-t border-border px-4 py-3 sm:px-5">
        <span className="flex h-9 min-w-0 flex-1 items-center rounded-md border border-input bg-card px-3 text-sm text-muted-foreground">
          Reply to this thread…
        </span>
        <span
          aria-hidden
          className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/40 text-primary-foreground"
        >
          <Send className="size-4" />
        </span>
      </div>
    </Card>
  );
}
