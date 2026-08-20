"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";

import { CollaboratorAvatars } from "@/components/signature-validator/CollaboratorAvatars";
import { ShareValidationDialog } from "@/components/signature-validator/ShareValidationDialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { TooltipProvider } from "@/components/ui/tooltip";
import { mockCollaborators, mockValidation } from "@/data/mockValidation";
import { withInvitedCollaborator } from "@/lib/collaborators";
import type { Collaborator } from "@/types/validation";

/**
 * Live demo of the collaboration corner, not a screenshot of it — the avatar
 * stack and the share dialog are the same components the validator header
 * mounts, wired to their own copy of the fixture so inviting someone here
 * cannot leak into a real validation session.
 */
export function CollaborationShowcase() {
  const [collaborators, setCollaborators] =
    useState<Collaborator[]>(mockCollaborators);
  const [highlightId, setHighlightId] = useState<string | null>(null);
  const [shareOpen, setShareOpen] = useState(false);

  function handleInvite(email: string) {
    setCollaborators((current) => {
      const { collaborators: next, person } = withInvitedCollaborator(
        current,
        email
      );
      setHighlightId(person.id);
      return next;
    });
  }

  return (
    <TooltipProvider>
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[0_1px_2px_0_rgb(13_18_32_/_0.04)]">
        <p className="border-b border-border bg-muted/50 px-4 py-2 font-mono text-[11px] tracking-wide text-muted-foreground">
          Validator header · top-right corner
        </p>

        {/* Same spacing and dividers as the real header, so the demo reads as
            the corner it is lifted from. */}
        <div className="flex h-14 items-center justify-end gap-2 px-4 sm:gap-3">
          <CollaboratorAvatars
            collaborators={collaborators}
            highlightId={highlightId}
            onOpenShare={() => setShareOpen(true)}
          />
          <Separator
            orientation="vertical"
            className="hidden !h-5 sm:block"
            decorative
          />
          <Button size="sm" onClick={() => setShareOpen(true)}>
            <Share2 aria-hidden />
            Share
          </Button>
        </div>

        <p className="border-t border-border bg-muted/40 px-4 py-2.5 text-xs leading-relaxed text-muted-foreground">
          This one is live. Hover a face for that person&rsquo;s status, or open{" "}
          <span className="font-medium text-foreground">Share</span> to invite
          someone and watch them appear in the stack.
        </p>
      </div>

      <ShareValidationDialog
        open={shareOpen}
        onOpenChange={setShareOpen}
        collaborators={collaborators}
        shareLink={mockValidation.shareLink}
        onInvite={handleInvite}
      />
    </TooltipProvider>
  );
}
