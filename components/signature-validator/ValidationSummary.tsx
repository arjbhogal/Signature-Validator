"use client";

import { useRef } from "react";
import { FileSignature, Landmark, ShieldCheck } from "lucide-react";

import { Card } from "@/components/ui/card";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import type { TrustIndicator } from "@/types/validation";

const INDICATOR_ICONS = {
  signatures: FileSignature,
  notary: Landmark,
  notarity: ShieldCheck,
} as const;

const TONE_STYLES: Record<TrustIndicator["tone"], string> = {
  success: "bg-success-soft text-success",
  brand: "bg-brand-soft text-brand",
  neutral: "bg-secondary text-secondary-foreground",
};

export function ValidationSummary({
  headline,
  summary,
  indicators,
}: {
  headline: string;
  summary: string;
  indicators: TrustIndicator[];
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const checkPathRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const targets = gsap.utils.toArray<HTMLElement>("[data-summary-reveal]");
      const indicatorEls = gsap.utils.toArray<HTMLElement>(
        "[data-indicator-reveal]"
      );

      const timeline = gsap.timeline();

      timeline.from(
        targets,
        {
          opacity: 0,
          y: 14,
          duration: 0.42,
          stagger: 0.07,
          ease: "power3.out",
        },
        0
      );

      // Small scale pop plus an SVG stroke reveal on the verification mark.
      timeline.from(
        "[data-check-badge]",
        { scale: 0.82, opacity: 0, duration: 0.36, ease: "power3.out" },
        0.05
      );

      if (checkPathRef.current) {
        const length = checkPathRef.current.getTotalLength();
        timeline.fromTo(
          checkPathRef.current,
          { strokeDasharray: length, strokeDashoffset: length },
          { strokeDashoffset: 0, duration: 0.4, ease: "power2.out" },
          0.18
        );
      }

      timeline.from(
        indicatorEls,
        {
          opacity: 0,
          y: 12,
          duration: 0.38,
          stagger: 0.08,
          ease: "power3.out",
        },
        0.24
      );
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef}>
      <Card className="overflow-hidden">
        <div className="flex flex-col gap-5 px-5 py-6 sm:flex-row sm:items-start sm:gap-5 sm:px-7 sm:py-7">
          <span
            data-check-badge
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-success-soft ring-1 ring-success-border"
          >
            <svg viewBox="0 0 24 24" fill="none" className="size-6">
              <path
                ref={checkPathRef}
                d="m5.5 12.4 4.2 4.3 8.8-9.4"
                stroke="var(--success)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          <div className="min-w-0">
            <h2
              data-summary-reveal
              className="text-xl font-semibold tracking-[-0.015em] text-foreground sm:text-[22px]"
            >
              {headline}
            </h2>
            <p
              data-summary-reveal
              className="mt-2 max-w-2xl text-[15px] leading-relaxed text-pretty text-muted-foreground"
            >
              {summary}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-px border-t border-border bg-border sm:grid-cols-3">
          {indicators.map((indicator) => {
            const Icon =
              INDICATOR_ICONS[indicator.id as keyof typeof INDICATOR_ICONS] ??
              ShieldCheck;

            return (
              <div
                key={indicator.id}
                data-indicator-reveal
                className="flex items-center gap-3 bg-card px-5 py-4 sm:px-6 sm:py-5"
              >
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-lg",
                    TONE_STYLES[indicator.tone]
                  )}
                >
                  <Icon className="size-4" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    {indicator.label}
                  </p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-foreground">
                    {indicator.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
