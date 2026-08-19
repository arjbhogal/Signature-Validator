"use client";

import { CircleHelp, ExternalLink } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  EIDAS_REFERENCE_URL,
  signatureLevelExplanations,
} from "@/data/mockValidation";
import type { SignatureLevelCode } from "@/types/validation";

/**
 * Secondary, educational only. The trust verdict is always readable without
 * opening this — it explains the eIDAS vocabulary, nothing more.
 */
export function SignatureLevelInfo({
  activeLevel,
}: {
  activeLevel: SignatureLevelCode;
}) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-6 gap-1 px-1.5 text-xs font-normal text-muted-foreground"
        >
          <CircleHelp className="size-3.5" aria-hidden />
          What does this mean?
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          eIDAS signature levels
        </p>
        <dl className="mt-3 flex flex-col gap-3">
          {signatureLevelExplanations.map((level) => (
            <div key={level.code}>
              <dt className="text-sm font-medium text-foreground">
                <span className="font-mono">{level.short}</span> —{" "}
                {level.title}
                {level.code === activeLevel && (
                  <span className="ml-1.5 text-xs font-normal text-brand">
                    used here
                  </span>
                )}
              </dt>
              <dd className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                {level.description}
              </dd>
            </div>
          ))}
        </dl>
        <a
          href={EIDAS_REFERENCE_URL}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-primary underline-offset-4 hover:underline"
        >
          European Commission reference
          <ExternalLink className="size-3" aria-hidden />
        </a>
      </PopoverContent>
    </Popover>
  );
}
