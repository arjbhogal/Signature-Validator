"use client";

import { useRef } from "react";
import { Check, ShieldCheck } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import type { AuditEvent, Provenance } from "@/types/validation";
import { AuditTrail } from "./AuditTrail";
import { SectionHeading } from "./SectionHeading";

export function NotarityProvenance({
  provenance,
  auditTrail,
}: {
  provenance: Provenance;
  auditTrail: AuditEvent[];
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from("[data-provenance-reveal]", {
        opacity: 0,
        y: 10,
        duration: 0.4,
        stagger: 0.06,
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

  const facts = [
    { label: "Session ID", value: provenance.sessionId, mono: true },
    { label: "Completed", value: provenance.completedAt },
    { label: "Document match", value: provenance.documentMatch },
  ];

  return (
    <section
      ref={rootRef}
      id="provenance-section"
      aria-labelledby="provenance-heading"
    >
      <SectionHeading
        id="provenance-heading"
        title="Provenance"
        description="Where this exact document came from."
      />

      <Card className="mt-4 overflow-hidden border-brand-border">
        <div className="bg-brand-soft/60 px-5 py-5 sm:px-6 sm:py-6">
          <div
            data-provenance-reveal
            className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-xs">
              <ShieldCheck className="size-5" aria-hidden />
            </span>

            <div className="min-w-0">
              <p className="flex items-center gap-2 text-[15px] font-semibold text-foreground">
                <Check className="size-4 text-success" aria-hidden />
                Notarized on {provenance.platform}
              </p>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-pretty text-muted-foreground">
                This exact document matches a completed notarization session on{" "}
                {provenance.platform}.
              </p>
            </div>
          </div>

          <dl
            data-provenance-reveal
            className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-3"
          >
            {facts.map((fact) => (
              <div key={fact.label} className="min-w-0">
                <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  {fact.label}
                </dt>
                <dd
                  className={
                    fact.mono
                      ? "mt-1 truncate font-mono text-[13px] text-foreground"
                      : "mt-1 text-sm font-medium text-foreground"
                  }
                  title={fact.value}
                >
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <Separator />

        <div className="px-5 py-6 sm:px-6 sm:py-7">
          <AuditTrail events={auditTrail} />
        </div>
      </Card>
    </section>
  );
}
