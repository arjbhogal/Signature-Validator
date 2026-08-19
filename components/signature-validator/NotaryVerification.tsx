"use client";

import { useState } from "react";
import {
  BadgeCheck,
  Check,
  ExternalLink,
  FileSignature,
  Landmark,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import type { DigitalSignature, Notary } from "@/types/validation";
import { SectionHeading } from "./SectionHeading";

export function NotaryVerification({
  notary,
  notarySignature,
}: {
  notary: Notary;
  /** The signature that carries the notary's certificate, if one was found. */
  notarySignature?: DigitalSignature;
}) {
  const [registryOpen, setRegistryOpen] = useState(false);

  const registryFields = [
    { label: "Registry", value: notary.registryName },
    { label: "Registration", value: notary.registration },
    { label: "Registry status", value: notary.registryStatus, status: true },
    {
      label: "Registry check",
      value: `Verified ${notary.registryCheckedAt}`,
    },
  ];

  return (
    <section id="notary-section" aria-labelledby="notary-heading">
      <SectionHeading
        id="notary-heading"
        title="Notary verification"
        description="Checked separately from the cryptographic signature: this confirms the signer is a notary listed in the public registry."
      />

      <Card className="mt-4 overflow-hidden">
        <div className="flex flex-col gap-5 px-5 py-5 sm:flex-row sm:items-start sm:px-6 sm:py-6">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-success-soft text-success ring-1 ring-success-border">
            <BadgeCheck className="size-5" aria-hidden />
          </span>

          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 text-sm font-semibold text-success">
              <Check className="size-4" aria-hidden />
              Registered notary verified
            </p>

            <p className="mt-2 text-lg font-semibold tracking-[-0.01em] text-foreground">
              {notary.name}
            </p>
            <p className="text-sm text-muted-foreground">
              {notary.role} · {notary.location}
            </p>

            <Accordion type="single" collapsible className="mt-5">
              <AccordionItem value="registry" className="border-b-0">
                <AccordionTrigger>
                  <span className="flex min-w-0 flex-1 flex-col text-left">
                    <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      Registry entry
                    </span>
                    <span className="mt-1 truncate text-[13px] text-muted-foreground">
                      {notary.registryName} · {notary.registryStatus}
                    </span>
                  </span>
                </AccordionTrigger>

                <AccordionContent className="pt-5 pb-0">
                  <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                    {registryFields.map((field) => (
                      <div key={field.label} className="min-w-0">
                        <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                          {field.label}
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-foreground">
                          {field.status ? (
                            <Badge
                              variant={
                                notary.registryStatusOk ? "success" : "warning"
                              }
                            >
                              {field.value}
                            </Badge>
                          ) : (
                            field.value
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <Button
                    type="button"
                    variant="link"
                    className="mt-4 h-auto px-0"
                    onClick={() => setRegistryOpen(true)}
                  >
                    View registry details
                    <ExternalLink aria-hidden />
                  </Button>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        {/* The two checks are deliberately shown as separate conclusions. */}
        <div className="grid grid-cols-1 gap-px border-t border-border bg-border sm:grid-cols-2">
          <ClaimRow
            icon={FileSignature}
            title="Cryptographic signature"
            status={notarySignature?.statusLabel ?? "Not found"}
            ok={notarySignature?.status === "valid"}
            body="The notary's signature is intact and its certificate chain is trusted."
          />
          <ClaimRow
            icon={Landmark}
            title="Registry identity"
            status="Verified"
            ok={notary.registryStatusOk}
            body={`The signer is listed as an active notary in the ${notary.registryName}.`}
          />
        </div>
      </Card>

      <RegistryDialog
        notary={notary}
        open={registryOpen}
        onOpenChange={setRegistryOpen}
      />
    </section>
  );
}

function ClaimRow({
  icon: Icon,
  title,
  status,
  ok,
  body,
}: {
  icon: typeof FileSignature;
  title: string;
  status: string;
  ok: boolean;
  body: string;
}) {
  return (
    <div className="bg-card px-5 py-4 sm:px-6 sm:py-5">
      <div className="flex items-center gap-2">
        <Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
        <p className="text-sm font-medium text-foreground">{title}</p>
        <Badge variant={ok ? "success" : "warning"} className="ml-auto">
          {ok && <Check aria-hidden />}
          {status}
        </Badge>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        {body}
      </p>
    </div>
  );
}

function RegistryDialog({
  notary,
  open,
  onOpenChange,
}: {
  notary: Notary;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const entries = [
    { label: "Registry", value: notary.registryName },
    { label: "Registration number", value: notary.registryNumber, mono: true },
    { label: "Registration district", value: notary.registration },
    { label: "Chamber", value: notary.chamberDistrict },
    { label: "Appointed on", value: notary.appointedOn },
    { label: "Jurisdiction", value: notary.jurisdiction },
    {
      label: "Last registry check",
      value: `${notary.registryCheckedAt} · automated lookup`,
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Registry details</DialogTitle>
          <DialogDescription>
            Public register entry matched during validation.
          </DialogDescription>
        </DialogHeader>

        <div className="px-6 pb-6">
          <div className="flex items-center gap-3 rounded-lg border border-success-border bg-success-soft px-4 py-3">
            <BadgeCheck className="size-5 shrink-0 text-success" aria-hidden />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">
                {notary.name}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {notary.role} · {notary.location} · {notary.registryStatus}
              </p>
            </div>
          </div>

          <Separator className="my-5" />

          <dl className="flex flex-col gap-4">
            {entries.map((entry) => (
              <div
                key={entry.label}
                className="grid gap-0.5 sm:grid-cols-[168px_1fr] sm:gap-4"
              >
                <dt className="text-xs text-muted-foreground sm:pt-px">
                  {entry.label}
                </dt>
                <dd
                  className={
                    entry.mono
                      ? "font-mono text-[13px] break-words text-foreground"
                      : "text-[13px] break-words text-foreground"
                  }
                >
                  {entry.value}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-5 rounded-lg border border-border bg-muted px-3.5 py-3 text-xs leading-relaxed text-muted-foreground">
            Prototype data. No request is made to the Austrian Chamber of Civil
            Law Notaries.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
