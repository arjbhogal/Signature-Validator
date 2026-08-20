"use client";

import { useEffect, useState } from "react";
import { Download, ExternalLink, FileText, FileWarning, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { SAMPLE_DOCUMENT_PATH } from "@/data/mockValidation";
import type { DocumentSummary } from "@/types/validation";

type AssetState = "checking" | "available" | "missing";

/**
 * Large document preview. The specimen PDF lives in `public/`, so the browser's
 * own PDF renderer does the work — no PDF library is added to the project.
 */
export function DocumentViewerDialog({
  document: summary,
  open,
  onOpenChange,
}: {
  document: DocumentSummary;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [asset, setAsset] = useState<AssetState>("checking");

  useEffect(() => {
    if (!open || asset !== "checking") return;

    let cancelled = false;
    fetch(SAMPLE_DOCUMENT_PATH, { method: "HEAD" })
      .then((response) => {
        if (!cancelled) setAsset(response.ok ? "available" : "missing");
      })
      .catch(() => {
        if (!cancelled) setAsset("missing");
      });

    return () => {
      cancelled = true;
    };
  }, [open, asset]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="flex h-[88dvh] max-h-none w-[calc(100vw-1.5rem)] max-w-none flex-col overflow-hidden p-0 sm:w-[90vw] lg:max-w-[1240px]"
      >
        <DialogTitle className="sr-only">
          {summary.fileName} preview
        </DialogTitle>
        <DialogDescription className="sr-only">
          Preview of the validated document. {summary.pages} pages,{" "}
          {summary.sizeLabel}.
        </DialogDescription>

        <header className="flex shrink-0 items-center gap-3 border-b border-border px-4 py-3 sm:px-5">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground">
            <FileText className="size-4" aria-hidden />
          </span>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-foreground">
              {summary.fileName}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {summary.pages} pages · {summary.sizeLabel}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Button asChild variant="outline" size="sm">
              <a href={SAMPLE_DOCUMENT_PATH} download={summary.fileName}>
                <Download aria-hidden />
                <span className="hidden sm:inline">Download</span>
                <span className="sr-only sm:hidden">Download</span>
              </a>
            </Button>

            <Button asChild variant="outline" size="sm">
              <a
                href={SAMPLE_DOCUMENT_PATH}
                target="_blank"
                rel="noreferrer noopener"
              >
                <ExternalLink aria-hidden />
                <span className="hidden sm:inline">Open in new tab</span>
                <span className="sr-only sm:hidden">Open in new tab</span>
              </a>
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-8 text-muted-foreground"
              onClick={() => onOpenChange(false)}
            >
              <X className="size-4" aria-hidden />
              <span className="sr-only">Close</span>
            </Button>
          </div>
        </header>

        <div className="min-h-0 flex-1 bg-muted p-2 sm:p-4">
          {asset === "available" ? (
            <iframe
              src={`${SAMPLE_DOCUMENT_PATH}#view=FitH`}
              title={`${summary.fileName} preview`}
              className="mx-auto block h-full w-full max-w-[900px] rounded-lg border border-border bg-card shadow-[0_2px_12px_-4px_rgb(13_18_32_/_0.16)]"
            />
          ) : (
            <MockPreview state={asset} summary={summary} />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Shown while the asset is being checked, and as a graceful fallback when the
 * PDF is not served from the current project path.
 */
function MockPreview({
  state,
  summary,
}: {
  state: AssetState;
  summary: DocumentSummary;
}) {
  const checking = state === "checking";

  return (
    <div className="mx-auto flex h-full w-full max-w-[900px] items-center justify-center rounded-lg border border-border bg-card">
      {checking ? (
        <div className="w-full max-w-md px-8">
          <div className="h-5 w-40 animate-pulse rounded bg-muted" />
          <div className="mt-6 flex flex-col gap-3">
            {[92, 100, 84, 96, 70].map((width, index) => (
              <div
                key={index}
                className="h-3 animate-pulse rounded bg-muted"
                style={{ width: `${width}%` }}
              />
            ))}
          </div>
          <span className="sr-only">Loading document preview</span>
        </div>
      ) : (
        <div className="max-w-sm px-8 text-center">
          <span className="mx-auto flex size-11 items-center justify-center rounded-xl bg-warning-soft text-warning ring-1 ring-warning-border">
            <FileWarning className="size-5" aria-hidden />
          </span>
          <p className="mt-4 text-sm font-medium text-foreground">
            Preview unavailable
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {summary.fileName} could not be loaded in this environment. The
            validation result above is unaffected.
          </p>
        </div>
      )}
    </div>
  );
}
