"use client";

import { useRef } from "react";
import { Check } from "lucide-react";

import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import type { AuditEvent } from "@/types/validation";

export function AuditTrail({ events }: { events: AuditEvent[] }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from("[data-audit-event]", {
        opacity: 0,
        y: 10,
        duration: 0.4,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 88%",
          once: true,
        },
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef}>
      <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        Audit trail
      </h3>

      <ol className="mt-4 flex flex-col">
        {events.map((event, index) => {
          const isLast = index === events.length - 1;

          return (
            <li
              key={event.id}
              data-audit-event
              className="relative flex gap-4 pb-5 last:pb-0"
            >
              {/* Connector line, stopping at the final node. */}
              {!isLast && (
                <span
                  aria-hidden
                  className="absolute top-6 bottom-0 left-[4.9375rem] w-px bg-border"
                />
              )}

              <time className="w-13 shrink-0 pt-0.5 text-right font-mono text-xs text-muted-foreground">
                {event.time}
              </time>

              <span
                aria-hidden
                className={cn(
                  "relative z-10 mt-0.5 flex size-[22px] shrink-0 items-center justify-center rounded-full",
                  event.terminal
                    ? "bg-success text-white"
                    : "border border-border bg-card"
                )}
              >
                {event.terminal ? (
                  <Check className="size-3.5" strokeWidth={3} />
                ) : (
                  <span className="size-1.5 rounded-full bg-muted-foreground/50" />
                )}
              </span>

              <div className="min-w-0 flex-1 pb-1">
                <p
                  className={cn(
                    "text-sm font-medium",
                    event.terminal ? "text-success" : "text-foreground"
                  )}
                >
                  {event.title}
                </p>
                <p className="mt-0.5 text-[13px] leading-relaxed text-muted-foreground">
                  {event.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
