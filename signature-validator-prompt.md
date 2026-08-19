# Build a premium Signature Validator prototype

You are working inside an **existing React application/template**.

Your task is to turn the existing app into a polished **Signature / Notarization Validator prototype for notarity**.

This is a **product-engineering click dummy**, not a production cryptographic validation system. The experience should feel realistic and complete, but signature verification, notary registry lookups, notarity provenance checks, invitations, and view tracking can all use deterministic mocked data.

## 0. First inspect the existing project

Before changing anything:

1. Inspect `package.json`, the folder structure, routing, styling setup, TypeScript config, and existing components.
2. Preserve the existing application framework and build tooling.
3. Do **not** rebuild or replace the project unnecessarily.
4. If this is a normal browser React app such as Vite, Next.js, etc., proceed with **shadcn/ui + Tailwind + GSAP**.
5. Do not convert the app into Expo or a native mobile application.
6. Reuse existing logo, fonts, colors, variables, and brand assets if the repository already contains them.

Then implement the feature.

---

# 1. UI libraries

Add and configure **shadcn/ui** in the existing application.

Use shadcn components where appropriate, especially:

- Button
- Card
- Badge
- Accordion
- Dialog
- Avatar
- AvatarGroup-style composition
- Tooltip
- Separator
- Input
- Dropdown / Select
- Progress
- Skeleton
- Alert
- Tabs if useful

Use **Lucide icons** rather than manually drawn icons.

Add:

- `gsap`
- `@gsap/react`

Use `useGSAP()` for animations so cleanup is handled properly.

Avoid adding a second general-purpose UI framework.

---

# 2. Design direction

The attached RTR Signature Validator screenshot is a **functional reference only**.

Do **not** reproduce its dated visual design.

Create a modern legal-tech / fintech interface that feels:

- trustworthy
- calm
- premium
- precise
- minimal
- highly readable
- slightly sophisticated rather than playful

Think modern SaaS product quality: Linear, Stripe, Vercel, Figma-level attention to spacing and interaction, but appropriate for a legal trust product.

Use the existing notarity branding if present.

If brand tokens are not available, use a restrained visual system based around:

- white / very light neutral backgrounds
- very dark ink/navy typography
- deep indigo as the main brand accent
- subtle violet secondary accent
- green only for verified/success states
- amber for warnings
- red only for invalid/error states

Avoid:

- huge gradients
- glassmorphism everywhere
- excessive shadows
- neon colors
- generic dashboard clutter
- oversized rounded cards
- unnecessary charts
- excessive animation

Cards should use subtle borders, small shadows only where useful, and medium border radii.

Primary target is a **desktop web app around 1280–1440px**, but make it responsive down to mobile widths.

---

# 3. Product structure

Create two main app states:

### A. Upload state
### B. Validation result state

A separate route is not necessary unless routing already exists.

State transitions can happen client-side.

---

# 4. Header

Create a clean top navigation.

Left:

**notarity** logo/wordmark if available.

Beside it or underneath it, make it clear this is the:

**Signature Validator**

Right side:

- small “How it works” text button
- overlapping collaborator avatars once a document has been validated
- **Share** button

On the initial upload state, the avatars may be hidden.

Keep the header lightweight. This should feel like a focused utility, not the main notarity dashboard.

---

# 5. Upload screen

Create a strong but minimal hero.

Headline:

**Verify a signed document**

Supporting copy:

> Upload a PDF to inspect its digital signatures, verify notary information, and check whether it was notarized with notarity.

Under it, create a large drag-and-drop upload area.

Include:

- upload icon
- “Drop your signed PDF here”
- secondary “or choose a file”
- `.PDF · Max 20 MB`
- Browse button

Accept PDF files.

For this prototype we do **not** need real cryptographic parsing.

When any PDF is uploaded, use the mocked fixture representing:

`PoA_signed_sample.pdf`

If that actual file exists in the repository/public assets, it may be reused, but the app must still work without parsing it.

Below the upload zone add a compact privacy message such as:

**Your document is only used for this validation session.**

Add a lock icon.

---

# 6. Validation transition

After the user selects a document, do not immediately show results.

Create a polished validation sequence lasting roughly **1.5–2 seconds**.

Animate through steps such as:

1. Reading document
2. Inspecting signatures
3. Checking certificates
4. Checking notary registry
5. Checking notarity records

Use a small animated progress element rather than a full-screen loading spinner.

Then transition into the result page.

The interaction should communicate that multiple trust checks are happening without pretending that this mock implementation performs real cryptographic validation.

---

# 7. Results page — information hierarchy

The results page should answer these questions almost immediately:

1. Is the document intact / valid?
2. How many signatures were found?
3. Was a notary detected?
4. Was this document notarized on notarity?
5. Who has access to this validation result?

At the top, show a clear document title:

**PoA_signed_sample.pdf**

and secondary metadata:

`PDF · 1.0 MB · 3 pages`

Include a secondary action:

**Validate another document**

---

# 8. Overall trust result

Create a prominent result summary card near the top.

Primary state:

✓ **Document successfully verified**

Supporting copy:

**3 valid signatures and 1 electronic seal detected. The document has not been modified since the final signature.**

Then show three compact trust indicators:

### Signatures
**4 detected**

### Notary
**Verified**

### notarity
**Notarized on notarity**

The user should understand the result in roughly 3 seconds without opening any detail panels.

Do not simply put everything in a giant green box.

Use green carefully: success icon, status badges and small visual indicators.

---

# 9. Document information

Create a compact “Document details” section.

Show:

- File name: `PoA_signed_sample.pdf`
- File type: `PDF`
- Size: `1.0 MB`
- Pages: `3`
- Signature format: `PAdES`
- Hash algorithm: `SHA-256`
- Document integrity: `Valid`

For the hash value, display a shortened monospace value, for example:

`ih/oyo2/WjVQXQS/.../0md7c=`

Add a copy icon.

---

# 10. Embedded cryptographic signatures

Create a major section titled:

**Digital signatures**

Subtitle:

**4 cryptographic signatures and seals were detected in this document.**

Display each item as a clean accordion/card.

The collapsed state needs enough information to understand it without opening it.

Example presentation:

---

### Signature 01

**Sebastian Wodniansky-Wildenfeld**

`Qualified electronic signature` badge

Signed **29 Jul 2026, 14:05**

Status on right:

✓ **Valid**

---

### Signature 02

**Sebastian Wodniansky-Wildenfeld**

`Advanced electronic signature` badge

Signed **29 Jul 2026, 14:08**

Status:

✓ **Valid**

---

### Notary signature

**Dr. Anna Beispiel**

`Qualified electronic signature`

Small secondary label:

**Notary detected**

Status:

✓ **Valid**

---

### Electronic seal

**notarity GmbH**

`Qualified electronic seal`

Signed **29 Jul 2026, 14:09**

Status:

✓ **Valid**

---

The prototype data is allowed to be mocked.

When an accordion is expanded, show organized metadata rather than a huge plain key/value dump.

Include:

### Signature
- signer
- signed at
- signature level
- signature format
- digest/hash algorithm
- integrity

### Certificate
- certificate subject
- issuer
- serial number
- valid from
- valid until
- trust status

Example values can be believable mocked certificate data.

Use monospace only for technical certificate identifiers.

Add a small:

**What does this mean?**

tooltip/popover beside the signature level.

Explain the three eIDAS levels concisely:

**SES — Simple electronic signature**  
Basic electronic indication of intent to sign.

**AES — Advanced electronic signature**  
More strongly linked to and capable of identifying the signer.

**QES — Qualified electronic signature**  
Highest eIDAS signature level, using a qualified certificate and qualified signature creation mechanism.

Keep this educational content secondary. Users should not need to understand eIDAS terminology to understand whether the document is trustworthy.

Reference for terminology:

`https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467109069/What+is+eSignature`

---

# 11. Notary detection + registry check

When the mocked notary signature is detected, add a separate high-value section:

## Notary verification

Show something visually stronger than ordinary certificate metadata.

Example:

✓ **Registered notary verified**

**Dr. Anna Beispiel**

Notary public · Vienna, Austria

Registry:

**Austrian Chamber of Civil Law Notaries**

Registration:

**Vienna**

Registry status:

**Active**

Registry check:

**Verified 29 Jul 2026**

Add a small external-link style action:

**View registry details**

This can open a mocked side panel/dialog rather than an actual website.

Clearly communicate the difference between:

- “the cryptographic signature is valid”
- “the signer is also recognized as a registered notary”

Do not merge these into a single ambiguous status.

Use the same notary object later in the notarity audit trail rather than duplicating hard-coded text.

---

# 12. “Notarized on notarity” provenance

Create one of the most visually important sections:

## Provenance

Use a subtle notarity-branded card.

Prominent status:

✓ **Notarized on notarity**

Supporting copy:

**This exact document matches a completed notarization session on notarity.**

Add compact metadata:

**Session ID**  
`NTR-2026-0729-1842`

**Completed**  
`29 Jul 2026 · 14:09 CEST`

**Document match**  
`Exact cryptographic hash match`

Add a small verified shield/seal illustration using normal UI icons rather than decorative artwork.

---

# 13. Audit trail

Inside the provenance card or directly underneath it, display an elegant vertical timeline.

Title:

**Audit trail**

Example events:

### 13:52
**Document uploaded**
PoA_signed_sample.pdf added to the notarization session.

### 13:58
**Identity verified**
Sebastian Wodniansky-Wildenfeld completed identity verification.

### 14:05
**Document signed**
Qualified electronic signature added.

### 14:07
**Notary verification completed**
Dr. Anna Beispiel verified the signer.

### 14:08
**Notarial signature added**
Dr. Anna Beispiel signed the document.

### 14:09
**notarity seal applied**
Final document sealed and session completed.

The final timeline event should visually terminate the process with a verified state.

Reuse the exact same mocked `notary` object used by the Notary Verification section.

Do not create separate inconsistent copies of the notary data.

---

# 14. Custom feature — Share validation result

This is the extra product feature for the assignment.

The core idea:

> A validated document often needs to be trusted by someone else, not only by the person who uploaded it. Let users securely share the validation result and understand whether recipients have already reviewed it.

Implement this prominently but without distracting from validation.

## Header collaborator state

Once a result exists, show a **Figma-style overlapping avatar group in the top right**.

Example collaborators:

- Arjun — owner
- Lisa — viewed
- Mark — viewed
- Sophie — invited, not viewed yet

Use maximum 3 visible avatars and then:

`+2`

Hovering an avatar should reveal:

**Lisa Wagner**  
Viewed 12 min ago

or:

**Sophie Keller**  
Invited · Not viewed yet

Give viewed users a tiny subtle green status indicator.

Pending users should have a neutral indicator.

---

# 15. Share dialog

Clicking **Share** opens a polished shadcn Dialog.

Title:

**Share validation**

Description:

**Invite someone to view this document's validation result.**

Include an email input:

`name@company.com`

and button:

**Send invitation**

Below that add:

### People with access

Rows with:

Avatar  
Name  
Email  
Status

Example:

**Arjun**  
Owner

**Lisa Wagner**  
lisa@example.com  
`Viewed`

**Mark Weber**  
mark@example.com  
`Viewed 12 min ago`

**Sophie Keller**  
sophie@example.com  
`Invited`

Also include a separator and:

**Share link**

Read-only short URL such as:

`notarity.com/verify/NTR-1842`

Button:

**Copy link**

After clicking copy, change momentarily to:

✓ **Copied**

Use mock client-side state.

If the user enters a new valid-looking email and clicks “Send invitation”:

- add a new avatar
- add the person to the access list
- mark status `Invited`
- show a subtle toast: **Invitation sent**
- close or clear the input appropriately

No backend or email API is needed.

---

# 16. Explain the product value of the share feature in the UI

Do not put an essay in the application.

A single sentence in the Share dialog or empty state is enough:

**Share a trusted validation result instead of asking recipients to verify the document again.**

This communicates the reason for the feature.

---

# 17. GSAP micro-interactions

Use GSAP deliberately and sparingly.

Animations should feel premium, not showy.

Implement:

### Upload area
On drag enter:
- border gently intensifies
- upload icon moves upward about 4px
- container scales approximately `1.005`

### Validation sequence
Use one GSAP timeline for the processing states.

### Result entrance
When validation finishes:
- summary content fades in and moves upward around 10–16px
- trust indicators enter with a small stagger

### Success state
Animate the verification/check icon with a tiny scale or SVG reveal.

### Signature rows
Stagger the signature cards slightly when first shown.

### Accordion
Keep shadcn's accessible accordion behavior but add only subtle content entrance animation if it does not conflict with Radix/shadcn behavior.

### Audit timeline
Timeline nodes reveal sequentially as the section enters the viewport or appears.

### Share dialog
Small opacity + scale entrance.

### Avatar updates
When a recipient is added, gently animate the new avatar into the avatar stack.

Animation guidelines:

- primarily 180–450ms
- ease similar to `power2.out` / `power3.out`
- avoid bounce effects
- avoid continuously running animation
- support `prefers-reduced-motion`
- no animation should delay a user action

---

# 18. Suggested component architecture

Do not put the entire interface into one file.

Create a sensible structure similar to:

```text
components/
  signature-validator/
    ValidatorHeader.tsx
    UploadPanel.tsx
    ValidationProgress.tsx
    ValidationSummary.tsx
    DocumentDetails.tsx
    SignatureList.tsx
    SignatureCard.tsx
    NotaryVerification.tsx
    NotarityProvenance.tsx
    AuditTrail.tsx
    CollaboratorAvatars.tsx
    ShareValidationDialog.tsx

data/
  mockValidation.ts

types/
  validation.ts
```

Adapt this structure to the existing repository conventions rather than forcing it exactly.

Create types/interfaces for:

- DocumentValidation
- DigitalSignature
- Certificate
- Notary
- AuditEvent
- Collaborator

Keep all mock data in one fixture instead of scattering hard-coded values through components.

---

# 19. State behavior

For this prototype keep state simple.

Possible high-level state:

```ts
type ValidatorState =
  | "idle"
  | "validating"
  | "validated"
  | "error";
```

Use normal React state unless the existing project already has a state management solution.

Required interactions:

- drag/drop PDF
- choose PDF from file picker
- simulated validation
- result screen
- expand/collapse signature metadata
- signature-level educational tooltip
- open notary registry details
- open Share dialog
- invite mock recipient
- copy mock link
- hover collaborator avatars
- validate another document / reset flow

---

# 20. Accessibility

Make the prototype accessible even though it is a click dummy.

Ensure:

- keyboard-accessible upload
- visible focus styles
- real buttons instead of clickable divs
- sufficient text contrast
- meaningful status text in addition to color
- accessible Dialog and Accordion primitives from shadcn
- tooltips should not contain information unavailable elsewhere
- `aria-live` for validation completion if appropriate
- `prefers-reduced-motion` support

---

# 21. Responsive behavior

Desktop is the main presentation.

At large widths:

- use approximately `max-w-6xl` / `max-w-7xl`
- avoid stretching textual information across the full viewport
- result summary can use a multi-column layout
- document details may be a compact grid

At tablet/mobile:

- collapse metadata grids
- signatures remain full-width
- audit trail remains vertical
- collaborator avatar group can reduce visible members
- Share dialog becomes near-full-width
- never introduce horizontal scrolling

---

# 22. Reference implementation

Use this RTR service as **information-architecture inspiration only**:

`https://www.rtr.at/TKP/was_wir_tun/vertrauensdienste/Signatur/signaturpruefung/Pruefung.de.html`

The reference successfully surfaces:

- document-level validation result
- filename
- hash
- size
- signature format
- individual signatures/seals

Retain that clarity, but redesign the experience from scratch into a modern notarity product.

Do not visually copy its blue section headers or table-heavy layout.

---

# 23. Important prototype constraint

This is intentionally a mock.

Do **not** spend time implementing:

- PDF cryptography
- PKI validation
- OCSP
- CRL lookups
- eIDAS Trusted List APIs
- actual notary registries
- notarity backend APIs
- authentication
- real invitations
- email delivery
- real view tracking
- persistent storage

Those are outside the scope.

Mock these states convincingly at the UI/data layer.

The goal is to demonstrate:

**product thinking + UX quality + technical implementation quality.**

---

# 24. Error state

Also create one lightweight alternative state so the product does not look like it only works on the happy path.

If the user uploads a non-PDF:

**Unsupported file type**

**Please upload a PDF document.**

If needed, a development-only way to trigger a failed validation may show:

**Document could not be verified**

with neutral guidance rather than a dramatic error screen.

Do not make this the main flow.

---

# 25. Final polish

Before finishing:

1. Run the app.
2. Fix TypeScript errors.
3. Fix console errors.
4. Verify responsive behavior.
5. Check that dialogs and accordions work with keyboard input.
6. Verify GSAP animations clean themselves up.
7. Make sure no component is visually broken at 1440px, 1024px, 768px and ~390px.
8. Remove placeholder lorem ipsum.
9. Remove unused dependencies/imports.
10. Ensure the default user journey is immediately demoable.

The first experience after opening the app should be:

**Upload → polished validation animation → convincing trust result → inspect signatures → see verified notary → see notarity audit trail → share result with another person.**

---

# 26. Definition of done

The implementation is complete when I can demo the following story without explaining the UI:

> I upload `PoA_signed_sample.pdf`. The application checks it, tells me clearly that the document is valid, shows every embedded signature and its metadata, identifies a registered notary, tells me the exact file was notarized on notarity, gives me an audit trail of what happened, and lets me share that trusted validation result with another person. I can see from the avatar group whether invited people have already viewed it.

Prioritize **visual quality, hierarchy, interaction quality and clarity** over engineering features that are invisible in the prototype.

Do not ask me to make individual design decisions unless something genuinely blocks implementation. Inspect the existing codebase, make sensible product decisions, implement the full prototype, and leave the project in a clean runnable state.