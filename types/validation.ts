/**
 * Domain types for the Signature Validator prototype.
 *
 * Everything here describes the *shape* of a validation result. The prototype
 * fills it from a single fixture (`data/mockValidation.ts`) — no cryptography,
 * PKI, registry or notarity API is involved.
 */

export type ValidatorState = "idle" | "validating" | "validated" | "error";

/** eIDAS signature levels, plus the qualified seal used by legal entities. */
export type SignatureLevelCode = "SES" | "AES" | "QES" | "QSEAL";

export type SignatureStatus = "valid" | "indeterminate" | "invalid";

/** Distinguishes an ordinary signer from the notary and from the platform seal. */
export type SignatureKind = "signature" | "notary" | "seal";

export interface Certificate {
  subject: string;
  issuer: string;
  serialNumber: string;
  validFrom: string;
  validUntil: string;
  /** Human readable trust conclusion, e.g. "Qualified — EU Trusted List". */
  trustStatus: string;
  trusted: boolean;
}

export interface DigitalSignature {
  id: string;
  /** Card heading, e.g. "Signature 01" or "Electronic seal". */
  label: string;
  kind: SignatureKind;
  signerName: string;
  /** Secondary line under the signer, e.g. "notarity GmbH · Vienna". */
  signerContext?: string;
  level: SignatureLevelCode;
  /** Spelled-out level, e.g. "Qualified electronic signature". */
  levelLabel: string;
  signedAt: string;
  signedAtIso: string;
  format: string;
  digestAlgorithm: string;
  integrity: string;
  status: SignatureStatus;
  statusLabel: string;
  certificate: Certificate;
  /** Links this signature to the shared `Notary` record when kind is "notary". */
  notaryId?: string;
}

export interface Notary {
  id: string;
  name: string;
  role: string;
  location: string;
  registryName: string;
  registration: string;
  registryNumber: string;
  registryStatus: string;
  registryStatusOk: boolean;
  registryCheckedAt: string;
  appointedOn: string;
  chamberDistrict: string;
  jurisdiction: string;
}

export interface AuditEvent {
  id: string;
  time: string;
  title: string;
  description: string;
  /** The closing event of the session — rendered as a verified terminator. */
  terminal?: boolean;
}

export interface Provenance {
  notarized: boolean;
  sessionId: string;
  completedAt: string;
  documentMatch: string;
  platform: string;
}

export type CollaboratorStatus = "owner" | "viewed" | "invited";

export interface Collaborator {
  id: string;
  name: string;
  email?: string;
  initials: string;
  status: CollaboratorStatus;
  /** e.g. "Viewed 12 min ago" or "Invited · Not viewed yet". */
  statusLabel: string;
  /** Tailwind classes for the avatar chip, keeps the group visually distinct. */
  tone: string;
}

export interface DocumentSummary {
  fileName: string;
  fileType: string;
  sizeLabel: string;
  pages: number;
  signatureFormat: string;
  hashAlgorithm: string;
  integrity: string;
  integrityOk: boolean;
  documentHashShort: string;
  documentHash: string;
}

export interface TrustIndicator {
  id: string;
  label: string;
  value: string;
  tone: "success" | "neutral" | "brand";
}

export interface DocumentValidation {
  document: DocumentSummary;
  overallStatus: "verified" | "failed";
  headline: string;
  summary: string;
  indicators: TrustIndicator[];
  signatures: DigitalSignature[];
  notary: Notary;
  provenance: Provenance;
  auditTrail: AuditEvent[];
  shareLink: string;
}

export interface ValidationStep {
  id: string;
  label: string;
  /** Share of the total sequence this step occupies (0–1). */
  weight: number;
}

export interface SignatureLevelExplanation {
  code: SignatureLevelCode;
  short: string;
  title: string;
  description: string;
}
