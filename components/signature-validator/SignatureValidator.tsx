"use client";

import { useCallback, useRef, useState } from "react";

import { TooltipProvider } from "@/components/ui/tooltip";
import {
  MAX_UPLOAD_BYTES,
  mockCollaborators,
  mockValidation,
} from "@/data/mockValidation";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import type { Collaborator, ValidatorState } from "@/types/validation";
import { DocumentDetails } from "./DocumentDetails";
import { DocumentViewerDialog } from "./DocumentViewerDialog";
import { NotaryVerification } from "./NotaryVerification";
import { NotarityProvenance } from "./NotarityProvenance";
import { ResultHeader } from "./ResultHeader";
import { ShareValidationDialog } from "./ShareValidationDialog";
import { SignatureList } from "./SignatureList";
import { UploadPanel } from "./UploadPanel";
import { ValidationFailed } from "./ValidationFailed";
import { ValidationProgress } from "./ValidationProgress";
import { ValidationSummary } from "./ValidationSummary";
import { ValidatorHeader } from "./ValidatorHeader";

/**
 * Demo hook: any file whose name contains "fail", "invalid" or "tampered"
 * resolves to the unverified outcome instead of the happy path.
 */
const FAILURE_HINT = /fail|invalid|tamper/i;

const AVATAR_TONES = [
  "bg-brand-soft text-brand",
  "bg-violet-soft text-violet",
  "bg-success-soft text-success",
  "bg-warning-soft text-warning",
];

export function SignatureValidator() {
  const [state, setState] = useState<ValidatorState>("idle");
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [collaborators, setCollaborators] =
    useState<Collaborator[]>(mockCollaborators);
  const [shareOpen, setShareOpen] = useState(false);
  const [highlightId, setHighlightId] = useState<string | null>(null);

  // The prototype always resolves to the same fixture, whatever PDF is dropped.
  const validation = mockValidation;
  const shouldFail = useRef(false);

  const handleFile = useCallback((file: File) => {
    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      setUploadError("Please upload a PDF document.");
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadError("This file is larger than 20 MB. Please upload a smaller PDF.");
      return;
    }

    setUploadError(null);
    shouldFail.current = FAILURE_HINT.test(file.name);
    setState("validating");
  }, []);

  const handleComplete = useCallback(() => {
    setState(shouldFail.current ? "error" : "validated");
  }, []);

  const handleReset = useCallback(() => {
    shouldFail.current = false;
    setUploadError(null);
    setState("idle");
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const handleInvite = useCallback((email: string) => {
    const localPart = email.split("@")[0] ?? email;
    const name = localPart
      .split(/[._-]+/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");
    const initials = name
      .split(" ")
      .map((part) => part.charAt(0))
      .join("")
      .slice(0, 2)
      .toUpperCase();

    const person: Collaborator = {
      id: `col-${email.toLowerCase()}`,
      name: name || email,
      email,
      initials: initials || email.slice(0, 2).toUpperCase(),
      status: "invited",
      statusLabel: "Invited · Not viewed yet",
      tone: AVATAR_TONES[0],
    };

    setCollaborators((current) => {
      // Newly invited people sit right after the owner so they are visible in
      // the (max 3) avatar stack and can animate in.
      const [owner, ...rest] = current;
      person.tone = AVATAR_TONES[current.length % AVATAR_TONES.length];
      return [owner, person, ...rest];
    });
    setHighlightId(person.id);
  }, []);

  const hasResult = state === "validated";

  return (
    <TooltipProvider>
      <div className="flex min-h-dvh flex-col">
        <ValidatorHeader
          hasResult={hasResult}
          collaborators={collaborators}
          highlightId={highlightId}
          onOpenShare={() => setShareOpen(true)}
        />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
          {state === "idle" && (
            <div className="flex min-h-[60vh] items-center justify-center">
              <UploadPanel onFile={handleFile} error={uploadError} />
            </div>
          )}

          {state === "validating" && (
            <div className="flex min-h-[60vh] items-center justify-center">
              <ValidationProgress
                fileName={validation.document.fileName}
                onComplete={handleComplete}
              />
            </div>
          )}

          {state === "error" && (
            <div className="flex min-h-[60vh] items-center justify-center">
              <ValidationFailed
                fileName={validation.document.fileName}
                onReset={handleReset}
              />
            </div>
          )}

          {hasResult && (
            <ValidationResult onReset={handleReset} />
          )}
        </main>

        <ShareValidationDialog
          open={shareOpen}
          onOpenChange={setShareOpen}
          collaborators={collaborators}
          shareLink={validation.shareLink}
          onInvite={handleInvite}
        />
      </div>
    </TooltipProvider>
  );
}

function ValidationResult({ onReset }: { onReset: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [viewerOpen, setViewerOpen] = useState(false);
  const validation = mockValidation;
  const notarySignature = validation.signatures.find(
    (signature) => signature.notaryId === validation.notary.id
  );

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from("[data-result-reveal]", {
        opacity: 0,
        y: 12,
        duration: 0.4,
        ease: "power3.out",
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="flex flex-col gap-10 sm:gap-12">
      <p aria-live="polite" className="sr-only">
        Validation complete. {validation.headline}. {validation.summary}
      </p>

      <ResultHeader
        document={validation.document}
        onReset={onReset}
        onOpenViewer={() => setViewerOpen(true)}
      />

      <ValidationSummary
        headline={validation.headline}
        summary={validation.summary}
        indicators={validation.indicators}
      />

      <DocumentDetails document={validation.document} />

      <SignatureList signatures={validation.signatures} />

      <NotaryVerification
        notary={validation.notary}
        notarySignature={notarySignature}
      />

      <NotarityProvenance
        provenance={validation.provenance}
        auditTrail={validation.auditTrail}
      />

      <DocumentViewerDialog
        document={validation.document}
        open={viewerOpen}
        onOpenChange={setViewerOpen}
      />
    </div>
  );
}
