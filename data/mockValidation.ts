import type {
  Collaborator,
  DocumentValidation,
  Notary,
  SignatureLevelExplanation,
  ValidationStep,
} from "@/types/validation";

/**
 * Single source of truth for the prototype.
 *
 * All values are deterministic mock data representing one already-notarized
 * document (`PoA_signed_sample.pdf`). No file is parsed and no network call is
 * made — uploading any PDF resolves to this fixture.
 */

/**
 * Shared notary record — referenced by the notary signature, the registry
 * section and the audit trail so the three can never drift apart.
 */
export const mockNotary: Notary = {
  id: "ntr-notary-anna-beispiel",
  name: "Dr. Anna Beispiel",
  role: "Notary public",
  location: "Vienna, Austria",
  registryName: "Austrian Chamber of Civil Law Notaries",
  registration: "Vienna",
  registryNumber: "AT-NOT-1042-VIE",
  registryStatus: "Active",
  registryStatusOk: true,
  registryCheckedAt: "29 Jul 2026",
  appointedOn: "14 Mar 2016",
  chamberDistrict: "Chamber district Vienna, Lower Austria and Burgenland",
  jurisdiction: "Republic of Austria · eIDAS Regulation (EU) No 910/2014",
};

export const mockValidation: DocumentValidation = {
  document: {
    fileName: "PoA_signed_sample.pdf",
    fileType: "PDF",
    sizeLabel: "1.0 MB",
    pages: 3,
    signatureFormat: "PAdES",
    hashAlgorithm: "SHA-256",
    integrity: "Valid",
    integrityOk: true,
    documentHashShort: "ih/oyo2/WjVQXQS/.../0md7c=",
    documentHash: "ih/oyo2/WjVQXQS0jKmR8xTn4pLbZ9wEuG3aVcHy0md7c=",
  },

  overallStatus: "verified",
  headline: "Document successfully verified",
  summary:
    "3 valid signatures and 1 electronic seal detected. The document has not been modified since the final signature.",

  indicators: [
    {
      id: "signatures",
      label: "Signatures",
      value: "4 detected",
      tone: "neutral",
    },
    { id: "notary", label: "Notary", value: "Verified", tone: "success" },
    {
      id: "notarity",
      label: "notarity",
      value: "Notarized on notarity",
      tone: "brand",
    },
  ],

  signatures: [
    {
      id: "sig-01",
      label: "Signature 01",
      kind: "signature",
      signerName: "Sebastian Wodniansky-Wildenfeld",
      signerContext: "Signer · Vienna, Austria",
      level: "QES",
      levelLabel: "Qualified electronic signature",
      signedAt: "29 Jul 2026, 14:05",
      signedAtIso: "2026-07-29T14:05:00+02:00",
      format: "PAdES-B-LTA",
      digestAlgorithm: "SHA-256",
      integrity: "Signed content intact",
      status: "valid",
      statusLabel: "Valid",
      certificate: {
        subject: "CN=Sebastian Wodniansky-Wildenfeld, C=AT",
        issuer: "CN=A-Trust-Qual-03, O=A-Trust GmbH, C=AT",
        serialNumber: "4A:1F:9C:20:7B:E4:11:88",
        validFrom: "12 Jan 2026",
        validUntil: "12 Jan 2029",
        trustStatus: "Qualified certificate · EU Trusted List",
        trusted: true,
      },
    },
    {
      id: "sig-02",
      label: "Signature 02",
      kind: "signature",
      signerName: "Sebastian Wodniansky-Wildenfeld",
      signerContext: "Signer · Vienna, Austria",
      level: "AES",
      levelLabel: "Advanced electronic signature",
      signedAt: "29 Jul 2026, 14:08",
      signedAtIso: "2026-07-29T14:08:00+02:00",
      format: "PAdES-B-T",
      digestAlgorithm: "SHA-256",
      integrity: "Signed content intact",
      status: "valid",
      statusLabel: "Valid",
      certificate: {
        subject: "CN=Sebastian Wodniansky-Wildenfeld, OU=Remote Signing, C=AT",
        issuer: "CN=notarity Signing CA G2, O=notarity GmbH, C=AT",
        serialNumber: "1C:77:BB:04:5D:9A:32:6E",
        validFrom: "03 Feb 2026",
        validUntil: "03 Feb 2028",
        trustStatus: "Trusted certificate chain",
        trusted: true,
      },
    },
    {
      id: "sig-03",
      label: "Notary signature",
      kind: "notary",
      notaryId: mockNotary.id,
      signerName: mockNotary.name,
      signerContext: mockNotary.role + " · " + mockNotary.location,
      level: "QES",
      levelLabel: "Qualified electronic signature",
      signedAt: "29 Jul 2026, 14:08",
      signedAtIso: "2026-07-29T14:08:30+02:00",
      format: "PAdES-B-LTA",
      digestAlgorithm: "SHA-256",
      integrity: "Signed content intact",
      status: "valid",
      statusLabel: "Valid",
      certificate: {
        subject: "CN=Dr. Anna Beispiel, T=Notar, C=AT",
        issuer: "CN=A-Trust-Qual-03, O=A-Trust GmbH, C=AT",
        serialNumber: "9E:D3:41:AF:60:12:7C:05",
        validFrom: "08 Apr 2025",
        validUntil: "08 Apr 2028",
        trustStatus: "Qualified certificate · EU Trusted List",
        trusted: true,
      },
    },
    {
      id: "sig-04",
      label: "Electronic seal",
      kind: "seal",
      signerName: "notarity GmbH",
      signerContext: "Platform seal · Vienna, Austria",
      level: "QSEAL",
      levelLabel: "Qualified electronic seal",
      signedAt: "29 Jul 2026, 14:09",
      signedAtIso: "2026-07-29T14:09:00+02:00",
      format: "PAdES-B-LTA",
      digestAlgorithm: "SHA-256",
      integrity: "Sealed content intact",
      status: "valid",
      statusLabel: "Valid",
      certificate: {
        subject: "CN=notarity GmbH, O=notarity GmbH, OI=VATAT-U74829105, C=AT",
        issuer: "CN=GLOBALTRUST 2020 QUALIFIED 1, O=e-commerce monitoring, C=AT",
        serialNumber: "2B:08:E5:71:C9:44:AD:13",
        validFrom: "21 Nov 2025",
        validUntil: "21 Nov 2028",
        trustStatus: "Qualified seal certificate · EU Trusted List",
        trusted: true,
      },
    },
  ],

  notary: mockNotary,

  provenance: {
    notarized: true,
    sessionId: "NTR-2026-0729-1842",
    completedAt: "29 Jul 2026 · 14:09 CEST",
    documentMatch: "Exact cryptographic hash match",
    platform: "notarity",
  },

  auditTrail: [
    {
      id: "evt-1",
      time: "13:52",
      title: "Document uploaded",
      description: "PoA_signed_sample.pdf added to the notarization session.",
    },
    {
      id: "evt-2",
      time: "13:58",
      title: "Identity verified",
      description:
        "Sebastian Wodniansky-Wildenfeld completed identity verification.",
    },
    {
      id: "evt-3",
      time: "14:05",
      title: "Document signed",
      description: "Qualified electronic signature added.",
    },
    {
      id: "evt-4",
      time: "14:07",
      title: "Notary verification completed",
      description: mockNotary.name + " verified the signer.",
    },
    {
      id: "evt-5",
      time: "14:08",
      title: "Notarial signature added",
      description: mockNotary.name + " signed the document.",
    },
    {
      id: "evt-6",
      time: "14:09",
      title: "notarity seal applied",
      description: "Final document sealed and session completed.",
      terminal: true,
    },
  ],

  shareLink: "notarity.com/verify/NTR-1842",
};

/** Initial access list for the share feature. */
export const mockCollaborators: Collaborator[] = [
  {
    id: "col-arjun",
    name: "Arjun",
    initials: "AR",
    status: "owner",
    statusLabel: "Owner",
    tone: "bg-brand-soft text-brand",
  },
  {
    id: "col-lisa",
    name: "Lisa Wagner",
    email: "lisa@example.com",
    initials: "LW",
    status: "viewed",
    statusLabel: "Viewed 12 min ago",
    tone: "bg-violet-soft text-violet",
  },
  {
    id: "col-mark",
    name: "Mark Weber",
    email: "mark@example.com",
    initials: "MW",
    status: "viewed",
    statusLabel: "Viewed 40 min ago",
    tone: "bg-success-soft text-success",
  },
  {
    id: "col-sophie",
    name: "Sophie Keller",
    email: "sophie@example.com",
    initials: "SK",
    status: "invited",
    statusLabel: "Invited · Not viewed yet",
    tone: "bg-muted text-muted-foreground",
  },
];

/** Steps shown during the simulated validation sequence (~1.8s total). */
export const validationSteps: ValidationStep[] = [
  { id: "read", label: "Reading document", weight: 0.16 },
  { id: "signatures", label: "Inspecting signatures", weight: 0.22 },
  { id: "certificates", label: "Checking certificates", weight: 0.22 },
  { id: "registry", label: "Checking notary registry", weight: 0.2 },
  { id: "notarity", label: "Checking notarity records", weight: 0.2 },
];

/** Educational content for the "What does this mean?" popover. */
export const signatureLevelExplanations: SignatureLevelExplanation[] = [
  {
    code: "SES",
    short: "SES",
    title: "Simple electronic signature",
    description: "Basic electronic indication of intent to sign.",
  },
  {
    code: "AES",
    short: "AES",
    title: "Advanced electronic signature",
    description:
      "More strongly linked to and capable of identifying the signer.",
  },
  {
    code: "QES",
    short: "QES",
    title: "Qualified electronic signature",
    description:
      "Highest eIDAS signature level, using a qualified certificate and qualified signature creation mechanism.",
  },
];

export const EIDAS_REFERENCE_URL =
  "https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467109069/What+is+eSignature";

export const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;

/**
 * Specimen PDF served from `public/`, shown in the document viewer.
 * If the asset is missing the viewer falls back to a mocked preview state.
 */
export const SAMPLE_DOCUMENT_PATH = "/PoA_signed_sample.pdf";
