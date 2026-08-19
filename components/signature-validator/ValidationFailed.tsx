"use client";

import { RotateCcw, ShieldAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const GUIDANCE = [
  "The file may have been changed after it was signed.",
  "The signature may have been created outside the validated trust list.",
  "Re-exporting or flattening a signed PDF removes its signatures.",
];

/**
 * Alternative outcome so the prototype is not happy-path only. Kept neutral —
 * an unverified document is usually a process problem, not an accusation.
 */
export function ValidationFailed({
  fileName,
  onReset,
}: {
  fileName: string;
  onReset: () => void;
}) {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <Card className="px-5 py-6 sm:px-7 sm:py-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-warning-soft text-warning ring-1 ring-warning-border">
            <ShieldAlert className="size-5" aria-hidden />
          </span>

          <div className="min-w-0">
            <h1 className="text-xl font-semibold tracking-[-0.015em] text-foreground">
              Document could not be verified
            </h1>
            <p className="mt-2 text-[15px] leading-relaxed text-pretty text-muted-foreground">
              We could not confirm the signatures in{" "}
              <span className="font-medium text-foreground">{fileName}</span>.
              This does not necessarily mean the document is fraudulent.
            </p>

            <ul className="mt-4 flex flex-col gap-2">
              {GUIDANCE.map((item) => (
                <li
                  key={item}
                  className="flex gap-2.5 text-sm text-muted-foreground"
                >
                  <span
                    aria-hidden
                    className="mt-[7px] size-1.5 shrink-0 rounded-full bg-border"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onReset}
              className="mt-6"
            >
              <RotateCcw aria-hidden />
              Validate another document
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
