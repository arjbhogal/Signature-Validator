"use client";

import { ExternalLink, FileSearch, Landmark, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { EIDAS_REFERENCE_URL } from "@/data/mockValidation";

const STEPS = [
  {
    icon: FileSearch,
    title: "Signatures are read from the file",
    body: "Every embedded signature and seal is listed with its signer, timestamp and eIDAS level.",
  },
  {
    icon: ShieldCheck,
    title: "Certificates are checked",
    body: "Each signing certificate is checked against its issuer and the EU Trusted List, and the document is checked for changes made after signing.",
  },
  {
    icon: Landmark,
    title: "Notary and notarity records are matched",
    body: "Signers are matched against the notary registry, and the document hash is matched against completed notarizations on notarity.",
  },
];

export function HowItWorksDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="text-muted-foreground">
          How it works
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>How validation works</DialogTitle>
          <DialogDescription>
            What the Signature Validator checks when you upload a signed PDF.
          </DialogDescription>
        </DialogHeader>

        <div className="px-6 pb-6">
          <ul className="flex flex-col gap-5">
            {STEPS.map((step) => (
              <li key={step.title} className="flex gap-3.5">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <step.icon className="size-4" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {step.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-6 rounded-lg border border-border bg-muted px-3.5 py-3 text-xs leading-relaxed text-muted-foreground">
            This is a product prototype. Validation results are demonstrative
            mock data — no cryptographic verification, registry lookup or
            notarity API call is performed.
          </p>

          <Button asChild variant="link" className="mt-3 h-auto px-0">
            <a
              href={EIDAS_REFERENCE_URL}
              target="_blank"
              rel="noreferrer noopener"
            >
              Learn about eIDAS signature levels
              <ExternalLink aria-hidden />
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
