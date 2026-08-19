"use client";

import { useRef } from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import type { Collaborator } from "@/types/validation";

const MAX_VISIBLE = 3;

export function CollaboratorAvatars({
  collaborators,
  /** Id of the most recently invited person, so it can animate into the stack. */
  highlightId,
  onOpenShare,
}: {
  collaborators: Collaborator[];
  highlightId?: string | null;
  onOpenShare: () => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  const visible = collaborators.slice(0, MAX_VISIBLE);
  const overflow = collaborators.length - visible.length;

  useGSAP(
    () => {
      if (!highlightId || prefersReducedMotion()) return;
      const target = rootRef.current?.querySelector(
        `[data-collaborator="${highlightId}"]`
      );
      if (!target) return;

      gsap.from(target, {
        scale: 0.5,
        opacity: 0,
        duration: 0.36,
        ease: "power3.out",
      });
    },
    { scope: rootRef, dependencies: [highlightId] }
  );

  return (
    <div
      ref={rootRef}
      className="flex items-center"
      aria-label={`${collaborators.length} people have access to this validation`}
    >
      {visible.map((person, index) => (
        <Tooltip key={person.id}>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={onOpenShare}
              data-collaborator={person.id}
              className={cn(
                "relative rounded-full ring-2 ring-card transition-transform duration-200 hover:z-10 hover:-translate-y-0.5",
                index > 0 && "-ml-2"
              )}
              style={{ zIndex: visible.length - index }}
            >
              <Avatar className="size-8">
                <AvatarFallback className={person.tone}>
                  {person.initials}
                </AvatarFallback>
              </Avatar>
              <span
                aria-hidden
                className={cn(
                  "absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full ring-2 ring-card",
                  person.status === "invited" ? "bg-border" : "bg-success"
                )}
              />
              <span className="sr-only">
                {person.name} — {person.statusLabel}
              </span>
            </button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            <p className="font-medium text-foreground">{person.name}</p>
            <p className="text-muted-foreground">{person.statusLabel}</p>
          </TooltipContent>
        </Tooltip>
      ))}

      {overflow > 0 && (
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={onOpenShare}
              className="relative -ml-2 flex size-8 items-center justify-center rounded-full bg-secondary text-[11px] font-semibold text-muted-foreground ring-2 ring-card transition-colors hover:bg-accent"
            >
              +{overflow}
              <span className="sr-only">
                {overflow} more {overflow === 1 ? "person" : "people"} with
                access
              </span>
            </button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            {collaborators.slice(MAX_VISIBLE).map((person) => (
              <p key={person.id} className="text-muted-foreground">
                <span className="font-medium text-foreground">
                  {person.name}
                </span>{" "}
                — {person.statusLabel}
              </p>
            ))}
          </TooltipContent>
        </Tooltip>
      )}
    </div>
  );
}
