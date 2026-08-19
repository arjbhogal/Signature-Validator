"use client";

import { Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { CollaboratorAvatars } from "./CollaboratorAvatars";
import { HowItWorksDialog } from "./HowItWorksDialog";
import { NotarityLogo } from "./NotarityLogo";
import type { Collaborator } from "@/types/validation";

export function ValidatorHeader({
  hasResult,
  collaborators,
  highlightId,
  onOpenShare,
}: {
  hasResult: boolean;
  collaborators: Collaborator[];
  highlightId?: string | null;
  onOpenShare: () => void;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <NotarityLogo />
          <Separator
            orientation="vertical"
            className="hidden !h-5 sm:block"
            decorative
          />
          <span className="hidden truncate text-sm font-medium text-muted-foreground sm:block">
            Signature Validator
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:block">
            <HowItWorksDialog />
          </div>

          {hasResult && (
            <>
              <CollaboratorAvatars
                collaborators={collaborators}
                highlightId={highlightId}
                onOpenShare={onOpenShare}
              />
              <Separator
                orientation="vertical"
                className="hidden !h-5 sm:block"
                decorative
              />
            </>
          )}

          {hasResult ? (
            <Button size="sm" onClick={onOpenShare}>
              <Share2 aria-hidden />
              Share
            </Button>
          ) : (
            <Tooltip>
              <TooltipTrigger asChild>
                {/* Wrapper keeps the tooltip reachable while the button is disabled. */}
                <span tabIndex={0} className="rounded-md">
                  <Button size="sm" variant="outline" disabled>
                    <Share2 aria-hidden />
                    Share
                  </Button>
                </span>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                Validate a document to share its result.
              </TooltipContent>
            </Tooltip>
          )}
        </div>
      </div>

      {/* Second line on small screens keeps the product name visible. */}
      <div className="border-t border-border px-4 py-1.5 sm:hidden">
        <span className="text-xs font-medium text-muted-foreground">
          Signature Validator
        </span>
      </div>
    </header>
  );
}
