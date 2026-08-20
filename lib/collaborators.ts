import type { Collaborator } from "@/types/validation";

const AVATAR_TONES = [
  "bg-brand-soft text-brand",
  "bg-violet-soft text-violet",
  "bg-success-soft text-success",
  "bg-warning-soft text-warning",
];

/**
 * Builds the collaborator record for a freshly invited email address and slots
 * it into the list.
 *
 * The prototype has no directory to look names up in, so a display name is
 * derived from the local part of the address. New people sit right after the
 * owner so they land inside the (max 3) visible avatar stack and can animate
 * in.
 *
 * Shared by the validator header and the collaboration demo on the process
 * page, so both behave identically.
 */
export function withInvitedCollaborator(
  current: Collaborator[],
  email: string
): { collaborators: Collaborator[]; person: Collaborator } {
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
    tone: AVATAR_TONES[current.length % AVATAR_TONES.length],
  };

  const [owner, ...rest] = current;
  return { collaborators: [owner, person, ...rest], person };
}
