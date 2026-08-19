# notarity — Signature Validator (prototype)

A product-engineering click dummy: upload a signed PDF, watch it run through a
set of trust checks, read the result, inspect every embedded signature, see the
notary and the notarity provenance, and share the validation result with
someone else.

**This is a mock.** No PDF is parsed, no cryptography is performed, and no
registry, trusted-list or notarity API is contacted. Every result comes from one
deterministic fixture.

## Run it

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Demo path

1. Drop any PDF (or click the upload area and pick one).
2. A ~1.8 s sequence runs through five trust checks.
3. The result page shows the overall verdict, document details, four
   signatures/seals, notary verification, notarity provenance and an audit trail.
4. Click any of the three trust indicators in the summary card to jump to the
   matching section — the destination flashes briefly.
5. Click **View document** or the filename to open the PDF preview, with
   download and open-in-new-tab actions.
6. Click **Share** (or the avatar stack) to invite someone, copy the share link
   and see who has already viewed the result.
7. **Validate another document** returns to the upload state.

### Alternative states

| State | How to reach it |
| --- | --- |
| Unsupported file | Upload anything that is not a PDF |
| File too large | Upload a PDF over 20 MB |
| Failed validation | Upload a PDF whose file name contains `fail`, `invalid` or `tampered` |

## Stack

Built on the existing Next.js App Router template.

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** — design tokens live in `app/globals.css`
- **shadcn/ui** components on Radix primitives (`components/ui/`)
- **lucide-react** icons
- **GSAP** + `@gsap/react` (`useGSAP`) for micro-interactions
- **sonner** for toasts

## Structure

```text
app/
  globals.css                  design tokens (colour, radius, motion)
  layout.tsx                   fonts, metadata, toaster
  page.tsx                     mounts the validator

components/
  ui/                          shadcn primitives
  signature-validator/
    SignatureValidator.tsx     state machine + layout
    ValidatorHeader.tsx        wordmark, how-it-works, avatars, share
    UploadPanel.tsx            hero + drag & drop
    ValidationProgress.tsx     simulated check sequence
    ResultHeader.tsx           file title + reset
    ValidationSummary.tsx      overall verdict + trust indicators
    DocumentDetails.tsx        file properties + hash
    DocumentViewerDialog.tsx   large PDF preview
    SignatureList.tsx          section wrapper
    SignatureCard.tsx          one signature/seal accordion row
    SignatureLevelInfo.tsx     eIDAS level explainer popover
    NotaryVerification.tsx     registry check + registry dialog
    NotarityProvenance.tsx     notarized-on-notarity card
    AuditTrail.tsx             session timeline
    CollaboratorAvatars.tsx    overlapping avatar stack
    ShareValidationDialog.tsx  invite, access list, share link
    ValidationFailed.tsx       unverified outcome
    NotarityLogo.tsx           placeholder wordmark
    HowItWorksDialog.tsx       what the validator checks

public/PoA_signed_sample.pdf   specimen PDF shown in the viewer

data/mockValidation.ts         the single fixture
types/validation.ts            domain types
lib/                           cn(), gsap setup, copy hook, section scrolling
```

All mock values — including the notary, who is referenced by both the notary
verification section and the audit trail — live in `data/mockValidation.ts`.

## Notes

- **Design**: light, high-contrast legal-tech surface. Deep indigo is the brand
  accent; green is reserved for verified states, amber for the unverified
  outcome. Cards use subtle borders and medium radii.
- **Accessibility**: real buttons throughout, keyboard-accessible upload,
  visible focus rings, status conveyed in text as well as colour, Radix
  dialog/accordion/popover primitives, and `aria-live` announcements for
  validation progress and completion.
- **Motion**: every GSAP timeline is built inside `useGSAP()` so it is reverted
  on unmount, and every component checks `prefers-reduced-motion` before
  animating.
- **Information architecture** takes cues from the RTR signature check service;
  the visual design does not.
