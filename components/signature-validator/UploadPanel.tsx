"use client";

import { useRef, useState } from "react";
import {
  ArrowRight,
  FileText,
  Lock,
  Route,
  TriangleAlert,
  UploadCloud,
} from "lucide-react";
import Link from "next/link";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export function UploadPanel({
  onFile,
  error,
}: {
  onFile: (file: File) => void;
  error: string | null;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const zoneRef = useRef<HTMLButtonElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Nested dragenter/dragleave events fire constantly; a depth counter keeps
  // the highlight stable while the pointer moves over child elements.
  const dragDepth = useRef(0);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(rootRef.current?.querySelectorAll("[data-upload-reveal]") ?? [], {
        opacity: 0,
        y: 12,
        duration: 0.42,
        stagger: 0.06,
        ease: "power3.out",
      });
    },
    { scope: rootRef }
  );

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.to(zoneRef.current, {
        scale: isDragging ? 1.005 : 1,
        duration: 0.22,
        ease: "power2.out",
      });
      gsap.to(iconRef.current, {
        y: isDragging ? -4 : 0,
        duration: 0.24,
        ease: "power2.out",
      });
    },
    { dependencies: [isDragging] }
  );

  function handleFiles(files: FileList | null) {
    const file = files?.[0];
    if (file) onFile(file);
  }

  return (
    <div ref={rootRef} className="mx-auto w-full max-w-2xl">
      {/* Entry point to the write-up of how this prototype was built. The
          third column only exists from `sm` up; below it the button wraps
          underneath the copy. */}
      <Alert
        data-upload-reveal
        className="mb-8 border-brand-border bg-brand-soft/60 sm:grid-cols-[auto_1fr_auto]"
      >
        <Route className="!text-brand" aria-hidden />
        <AlertTitle>Curious how this was built?</AlertTitle>
        <AlertDescription>
          A short write-up of my process: the stack I picked, what blocked me,
          and what I&rsquo;d build next.
        </AlertDescription>
        <Button
          asChild
          size="sm"
          className="col-start-2 mt-2.5 w-fit sm:col-start-3 sm:row-span-2 sm:row-start-1 sm:mt-0 sm:self-center"
        >
          <Link href="/process">
            Read the write-up
            <ArrowRight aria-hidden />
          </Link>
        </Button>
      </Alert>

      <div className="text-center" data-upload-reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
          <FileText className="size-3.5 text-brand" aria-hidden />
          Signature &amp; notarization check
        </span>
      </div>

      <h1
        data-upload-reveal
        className="mt-5 text-center text-3xl font-semibold tracking-[-0.02em] text-balance text-foreground sm:text-[38px] sm:leading-[1.15]"
      >
        Verify a signed document
      </h1>

      <p
        data-upload-reveal
        className="mx-auto mt-3.5 max-w-xl text-center text-[15px] leading-relaxed text-pretty text-muted-foreground"
      >
        Upload a PDF to inspect its digital signatures, verify notary
        information, and check whether it was notarized with notarity.
      </p>

      <div data-upload-reveal className="mt-8">
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="sr-only"
          tabIndex={-1}
          onChange={(event) => {
            handleFiles(event.target.files);
            // Allows re-selecting the same file after a reset.
            event.target.value = "";
          }}
        />

        <button
          ref={zoneRef}
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragEnter={(event) => {
            event.preventDefault();
            dragDepth.current += 1;
            setIsDragging(true);
          }}
          onDragOver={(event) => event.preventDefault()}
          onDragLeave={(event) => {
            event.preventDefault();
            dragDepth.current -= 1;
            if (dragDepth.current <= 0) {
              dragDepth.current = 0;
              setIsDragging(false);
            }
          }}
          onDrop={(event) => {
            event.preventDefault();
            dragDepth.current = 0;
            setIsDragging(false);
            handleFiles(event.dataTransfer.files);
          }}
          aria-describedby="upload-constraints"
          className={cn(
            "flex w-full flex-col items-center justify-center rounded-xl border border-dashed px-6 py-12 text-center transition-colors duration-200 sm:py-16",
            isDragging
              ? "border-brand bg-brand-soft/60"
              : "border-input bg-card hover:border-ring/60 hover:bg-accent/40"
          )}
        >
          <span
            ref={iconRef}
            className={cn(
              "flex size-12 items-center justify-center rounded-xl transition-colors duration-200",
              isDragging
                ? "bg-brand text-primary-foreground"
                : "bg-brand-soft text-brand"
            )}
          >
            <UploadCloud className="size-6" aria-hidden />
          </span>

          <span className="mt-5 block text-base font-medium text-foreground">
            Drop your signed PDF here
          </span>
          <span className="mt-1 block text-sm text-muted-foreground">
            or choose a file
          </span>

          <span className="mt-6 inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-xs">
            Browse
          </span>

          <span
            id="upload-constraints"
            className="mt-4 block font-mono text-xs tracking-wide text-muted-foreground"
          >
            .PDF · Max 20 MB
          </span>
        </button>
      </div>

      {error && (
        <Alert variant="destructive" className="mt-4" data-upload-error>
          <TriangleAlert aria-hidden />
          <AlertTitle>Unsupported file type</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <p
        data-upload-reveal
        className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground"
      >
        <Lock className="size-3.5" aria-hidden />
        Your document is only used for this validation session.
      </p>
    </div>
  );
}
