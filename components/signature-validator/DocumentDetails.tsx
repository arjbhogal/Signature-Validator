"use client";

import { Check, Copy } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useCopy } from "@/lib/use-copy";
import type { DocumentSummary } from "@/types/validation";
import { SectionHeading } from "./SectionHeading";

export function DocumentDetails({ document }: { document: DocumentSummary }) {
  const { copied, copy } = useCopy();

  const fields = [
    { label: "File name", value: document.fileName },
    { label: "File type", value: document.fileType },
    { label: "Size", value: document.sizeLabel },
    { label: "Pages", value: String(document.pages) },
    { label: "Signature format", value: document.signatureFormat, mono: true },
    { label: "Hash algorithm", value: document.hashAlgorithm, mono: true },
  ];

  return (
    <section aria-labelledby="document-details-heading">
      <SectionHeading
        id="document-details-heading"
        title="Document details"
        description="Properties read from the uploaded file."
      />

      <Card className="mt-4 px-5 py-5 sm:px-6 sm:py-6">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-4">
          {fields.map((field) => (
            <div key={field.label} className="min-w-0">
              <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                {field.label}
              </dt>
              <dd
                className={
                  field.mono
                    ? "mt-1 truncate font-mono text-[13px] text-foreground"
                    : "mt-1 truncate text-sm font-medium text-foreground"
                }
                title={field.value}
              >
                {field.value}
              </dd>
            </div>
          ))}

          <div className="min-w-0">
            <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Document integrity
            </dt>
            <dd className="mt-1">
              <Badge variant={document.integrityOk ? "success" : "destructive"}>
                <Check aria-hidden />
                {document.integrity}
              </Badge>
            </dd>
          </div>

          <div className="col-span-2 min-w-0 border-t border-border pt-5 sm:col-span-3 lg:col-span-4">
            <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Document hash
            </dt>
            <dd className="mt-1 flex items-center gap-2">
              <code
                className="min-w-0 truncate font-mono text-[13px] text-foreground"
                title={document.documentHash}
              >
                {document.documentHashShort}
              </code>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-7 shrink-0 text-muted-foreground"
                onClick={() => copy(document.documentHash)}
                aria-label={
                  copied ? "Document hash copied" : "Copy document hash"
                }
              >
                {copied ? (
                  <Check className="size-3.5 text-success" aria-hidden />
                ) : (
                  <Copy className="size-3.5" aria-hidden />
                )}
              </Button>
              <span aria-live="polite" className="sr-only">
                {copied ? "Document hash copied to clipboard" : ""}
              </span>
            </dd>
          </div>
        </dl>
      </Card>
    </section>
  );
}
