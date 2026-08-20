"use client";

import { Check, FileSignature, Landmark, Stamp } from "lucide-react";

import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { DigitalSignature, SignatureKind } from "@/types/validation";
import { SignatureLevelInfo } from "./SignatureLevelInfo";

const KIND_ICONS: Record<SignatureKind, typeof FileSignature> = {
  signature: FileSignature,
  notary: Landmark,
  seal: Stamp,
};

const KIND_TONES: Record<SignatureKind, string> = {
  signature: "bg-secondary text-secondary-foreground",
  notary: "bg-brand-soft text-brand",
  seal: "bg-violet-soft text-violet",
};

export function SignatureCard({ signature }: { signature: DigitalSignature }) {
  const Icon = KIND_ICONS[signature.kind];

  const signatureFields = [
    { label: "Signer", value: signature.signerName },
    { label: "Signed at", value: signature.signedAt },
    { label: "Signature level", value: signature.levelLabel, level: true },
    { label: "Signature format", value: signature.format, mono: true },
    { label: "Digest algorithm", value: signature.digestAlgorithm, mono: true },
    { label: "Integrity", value: signature.integrity },
  ];

  const certificateFields = [
    { label: "Subject", value: signature.certificate.subject, mono: true },
    { label: "Issuer", value: signature.certificate.issuer, mono: true },
    {
      label: "Serial number",
      value: signature.certificate.serialNumber,
      mono: true,
    },
    { label: "Valid from", value: signature.certificate.validFrom },
    { label: "Valid until", value: signature.certificate.validUntil },
    { label: "Trust status", value: signature.certificate.trustStatus },
  ];

  return (
    <AccordionItem
      value={signature.id}
      data-signature-card
      className="px-5 py-4 sm:px-6 sm:py-5"
    >
      <AccordionTrigger>
        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-lg",
            KIND_TONES[signature.kind]
          )}
        >
          <Icon className="size-4" aria-hidden />
        </span>

        <span className="flex min-w-0 flex-1 flex-col gap-1.5">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {signature.label}
            </span>
            {signature.kind === "notary" && (
              <Badge variant="brand" className="px-1.5 py-0 text-[10px]">
                Notary detected
              </Badge>
            )}
            <StatusBadge signature={signature} className="ml-auto sm:hidden" />
          </span>

          <span className="break-words text-[15px] font-semibold text-foreground sm:truncate">
            {signature.signerName}
          </span>

          <span className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
            <Badge variant="outline" className="whitespace-normal text-left">
              {signature.levelLabel}
            </Badge>
            <span className="text-xs whitespace-nowrap text-muted-foreground">
              Signed {signature.signedAt}
            </span>
          </span>
        </span>

        <span className="ml-auto hidden shrink-0 items-center self-center sm:flex">
          <StatusBadge signature={signature} />
        </span>
      </AccordionTrigger>

      <AccordionContent className="pt-4 pb-1 sm:pl-13">
        <div className="grid gap-6 lg:grid-cols-2">
          <MetadataGroup
            title="Signature"
            fields={signatureFields}
            level={signature.level}
          />
          <MetadataGroup title="Certificate" fields={certificateFields} />
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}

/**
 * Rendered twice with complementary breakpoints: inline with the eyebrow label
 * on mobile, where the signer name needs the full column width, and in its own
 * right-hand column from `sm` up.
 */
function StatusBadge({
  signature,
  className,
}: {
  signature: DigitalSignature;
  className?: string;
}) {
  const isValid = signature.status === "valid";

  return (
    <Badge variant={isValid ? "success" : "destructive"} className={className}>
      {isValid && <Check aria-hidden />}
      {signature.statusLabel}
    </Badge>
  );
}

function MetadataGroup({
  title,
  fields,
  level,
}: {
  title: string;
  fields: {
    label: string;
    value: string;
    mono?: boolean;
    level?: boolean;
  }[];
  level?: DigitalSignature["level"];
}) {
  return (
    <div className="rounded-lg border border-border bg-muted/50 px-4 py-4">
      <h4 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        {title}
      </h4>
      <dl className="mt-3 flex flex-col gap-3">
        {fields.map((field) => (
          <div
            key={field.label}
            className="grid gap-0.5 sm:grid-cols-[132px_1fr] sm:gap-3"
          >
            <dt className="text-xs text-muted-foreground sm:pt-px">
              {field.label}
            </dt>
            <dd
              className={cn(
                "min-w-0 break-words text-foreground",
                field.mono ? "font-mono text-[12.5px]" : "text-[13px]"
              )}
            >
              {field.value}
              {field.level && level && (
                <span className="mt-0.5 block">
                  <SignatureLevelInfo activeLevel={level} />
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
