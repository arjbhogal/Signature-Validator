"use client";

import { FileText, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { DocumentSummary } from "@/types/validation";

export function ResultHeader({
  document,
  onReset,
  onOpenViewer,
}: {
  document: DocumentSummary;
  onReset: () => void;
  onOpenViewer: () => void;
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
            {/* The filename opens the same viewer as the button beside it. */}
            <button
              type="button"
              onClick={onOpenViewer}
              className="cursor-pointer rounded-sm underline-offset-4 transition-colors hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {document.fileName}
            </button>
          </h1>
          <p className="mt-0.5 truncate text-sm text-muted-foreground">
            {document.fileType} · {document.sizeLabel} · {document.pages} pages
          </p>
        </div>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant="outline" onClick={onOpenViewer}>
          <FileText aria-hidden />
          View document
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={onReset}>
          <RotateCcw aria-hidden />
          Validate another document
        </Button>
      </div>
    </div>
  );
}
