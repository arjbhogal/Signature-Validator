"use client";

import { useRef, useState } from "react";
import { Check, Copy, Link2, Mail } from "lucide-react";
import { toast } from "sonner";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { useCopy } from "@/lib/use-copy";
import { cn } from "@/lib/utils";
import type { Collaborator } from "@/types/validation";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

export function ShareValidationDialog({
  open,
  onOpenChange,
  collaborators,
  shareLink,
  onInvite,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  collaborators: Collaborator[];
  shareLink: string;
  onInvite: (email: string) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        animate={false}
        className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-[520px]"
        aria-describedby="share-validation-description"
      >
        <ShareDialogBody
          collaborators={collaborators}
          shareLink={shareLink}
          onInvite={onInvite}
        />
      </DialogContent>
    </Dialog>
  );
}

function ShareDialogBody({
  collaborators,
  shareLink,
  onInvite,
}: {
  collaborators: Collaborator[];
  shareLink: string;
  onInvite: (email: string) => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { copied, copy } = useCopy();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(rootRef.current, {
        opacity: 0,
        scale: 0.97,
        duration: 0.22,
        ease: "power2.out",
      });
      gsap.from(rootRef.current?.querySelectorAll("[data-share-row]") ?? [], {
        opacity: 0,
        y: 6,
        duration: 0.28,
        stagger: 0.035,
        delay: 0.06,
        ease: "power2.out",
      });
    },
    { scope: rootRef }
  );

  function handleInvite(event: React.FormEvent) {
    event.preventDefault();
    const value = email.trim();

    if (!EMAIL_PATTERN.test(value)) {
      setError("Enter a valid email address.");
      return;
    }
    if (
      collaborators.some(
        (person) => person.email?.toLowerCase() === value.toLowerCase()
      )
    ) {
      setError("This person already has access.");
      return;
    }

    setError(null);
    setEmail("");
    onInvite(value);
    toast.success("Invitation sent", {
      description: `${value} can now open this validation result.`,
    });
  }

  return (
    <div ref={rootRef}>
      <DialogHeader>
        <DialogTitle>Share validation</DialogTitle>
        <DialogDescription id="share-validation-description">
          Invite someone to view this document&rsquo;s validation result.
        </DialogDescription>
      </DialogHeader>

      <div className="px-6 pb-6">
        <form onSubmit={handleInvite} data-share-row>
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <Mail className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (error) setError(null);
                }}
                placeholder="name@company.com"
                aria-label="Email address"
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? "share-invite-error" : undefined}
                className="pl-9"
              />
            </div>
            <Button type="submit" className="sm:w-auto">
              Send invitation
            </Button>
          </div>
          <p
            id="share-invite-error"
            role={error ? "alert" : undefined}
            className={cn(
              "mt-2 text-xs text-destructive",
              !error && "sr-only"
            )}
          >
            {error}
          </p>
        </form>

        <p
          data-share-row
          className="mt-3 text-xs leading-relaxed text-muted-foreground"
        >
          Share a trusted validation result instead of asking recipients to
          verify the document again.
        </p>

        <Separator className="my-5" />

        <h3
          data-share-row
          className="text-xs font-semibold tracking-wide text-muted-foreground uppercase"
        >
          People with access
        </h3>

        <ul className="mt-3 flex flex-col">
          {collaborators.map((person) => (
            <li
              key={person.id}
              data-share-row
              className="flex items-center gap-3 py-2.5"
            >
              <Avatar className="size-8 shrink-0">
                <AvatarFallback className={person.tone}>
                  {person.initials}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">
                  {person.name}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {person.email ?? "You"}
                </p>
              </div>
              <Badge
                variant={
                  person.status === "owner"
                    ? "neutral"
                    : person.status === "viewed"
                      ? "success"
                      : "outline"
                }
                className="shrink-0"
              >
                {person.statusLabel}
              </Badge>
            </li>
          ))}
        </ul>

        <Separator className="my-5" />

        <h3
          data-share-row
          className="text-xs font-semibold tracking-wide text-muted-foreground uppercase"
        >
          Share link
        </h3>

        <div data-share-row className="mt-3 flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Link2 className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              readOnly
              value={shareLink}
              aria-label="Share link"
              onFocus={(event) => event.currentTarget.select()}
              className="bg-muted pl-9 font-mono text-xs"
            />
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => copy(`https://${shareLink}`)}
            className="sm:w-[132px]"
          >
            {copied ? (
              <>
                <Check className="text-success" aria-hidden />
                Copied
              </>
            ) : (
              <>
                <Copy aria-hidden />
                Copy link
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
