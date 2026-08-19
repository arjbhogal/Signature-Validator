"use client";

import { useRef, useState } from "react";
import { Check, FileText, LoaderCircle } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { validationSteps } from "@/data/mockValidation";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const TOTAL_DURATION = 1.8;

export function ValidationProgress({
  fileName,
  onComplete,
}: {
  fileName: string;
  onComplete: () => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useGSAP(
    () => {
      const reduced = prefersReducedMotion();

      if (reduced) {
        setStepIndex(validationSteps.length);
        setProgress(100);
        const timer = window.setTimeout(onComplete, 500);
        return () => window.clearTimeout(timer);
      }

      const counter = { value: 0 };
      const timeline = gsap.timeline({ onComplete });

      timeline.from(rootRef.current, {
        opacity: 0,
        y: 10,
        duration: 0.3,
        ease: "power2.out",
      });

      timeline.to(
        counter,
        {
          value: 100,
          duration: TOTAL_DURATION,
          ease: "power1.inOut",
          // Rounded so the bar updates at most once per percent.
          onUpdate: () => setProgress(Math.round(counter.value)),
        },
        0
      );

      // Advance the step list on the same timeline so labels and bar stay in sync.
      let elapsed = 0;
      validationSteps.forEach((step, index) => {
        elapsed += step.weight * TOTAL_DURATION;
        timeline.call(() => setStepIndex(index + 1), undefined, elapsed);
      });

      return () => timeline.kill();
    },
    { scope: rootRef }
  );

  const currentStep = validationSteps[Math.min(stepIndex, validationSteps.length - 1)];

  return (
    <div ref={rootRef} className="mx-auto w-full max-w-lg">
      <Card className="px-6 py-7 sm:px-8 sm:py-8">
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
            <FileText className="size-5" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">
              {fileName}
            </p>
            <p className="text-xs text-muted-foreground">
              Running trust checks…
            </p>
          </div>
        </div>

        <Progress
          value={progress}
          className="mt-6"
          aria-label="Validation progress"
        />

        <ul className="mt-6 flex flex-col gap-2.5">
          {validationSteps.map((step, index) => {
            const done = index < stepIndex;
            const active = index === stepIndex;

            return (
              <li
                key={step.id}
                className={cn(
                  "flex items-center gap-2.5 text-sm transition-colors duration-200",
                  done && "text-foreground",
                  active && "text-foreground",
                  !done && !active && "text-muted-foreground/60"
                )}
              >
                <span className="flex size-4 shrink-0 items-center justify-center">
                  {done ? (
                    <Check className="size-4 text-success" aria-hidden />
                  ) : active ? (
                    <LoaderCircle
                      className="size-3.5 animate-spin text-brand"
                      aria-hidden
                    />
                  ) : (
                    <span
                      aria-hidden
                      className="size-1.5 rounded-full bg-border"
                    />
                  )}
                </span>
                {step.label}
              </li>
            );
          })}
        </ul>

        <p aria-live="polite" className="sr-only">
          {stepIndex >= validationSteps.length
            ? "Validation complete."
            : `${currentStep.label}…`}
        </p>
      </Card>
    </div>
  );
}
