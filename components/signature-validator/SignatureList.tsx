"use client";

import { useRef } from "react";

import { Accordion } from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import type { DigitalSignature } from "@/types/validation";
import { SectionHeading } from "./SectionHeading";
import { SignatureCard } from "./SignatureCard";

export function SignatureList({
  signatures,
}: {
  signatures: DigitalSignature[];
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from("[data-signature-card]", {
        opacity: 0,
        y: 10,
        duration: 0.36,
        stagger: 0.06,
        delay: 0.1,
        ease: "power3.out",
      });
    },
    { scope: rootRef }
  );

  const sealCount = signatures.filter((item) => item.kind === "seal").length;
  const signatureCount = signatures.length - sealCount;

  return (
    <section
      ref={rootRef}
      id="signatures-section"
      aria-labelledby="signatures-heading"
    >
      <SectionHeading
        id="signatures-heading"
        title="Digital signatures"
        description={`${signatures.length} cryptographic signatures and seals were detected in this document.`}
      />

      <Card className="mt-4">
        <Accordion type="multiple">
          {signatures.map((signature) => (
            <SignatureCard key={signature.id} signature={signature} />
          ))}
        </Accordion>
      </Card>

      <p className="mt-3 text-xs text-muted-foreground">
        {signatureCount} signatures and {sealCount} electronic seal · expand a
        row for certificate details.
      </p>
    </section>
  );
}
