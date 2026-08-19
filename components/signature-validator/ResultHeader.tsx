"use client";

import { FileText, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { DocumentSummary } from "@/types/validation";

export function ResultHeader({
  document,
  onReset,
}: {
  document: DocumentSummary;
  onReset: () => void;
}) {
  return (
    <div
      data-result-reveal
      className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
    >
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground">
          <FileText className="size-5" aria-hidden />
        </span>
        <div className="min-w-0">
          <h1 className="truncate text-lg font-semibold tracking-[-0.015em] text-foreground sm:text-xl">
            {document.fileName}
          </h1>
          <p className="mt-0.5 truncate text-sm text-muted-foreground">
            {document.fileType} · {document.sizeLabel} · {document.pages} pages
          </p>
        </div>
      </div>

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={onReset}
        className="self-start sm:self-auto"
      >
        <RotateCcw aria-hidden />
        Validate another document
      </Button>
    </div>
  );
}
