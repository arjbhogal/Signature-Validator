"use client";

import { useRef } from "react";
import {
  ArrowLeft,
  BookmarkCheck,
  Eye,
  Files,
  FolderTree,
  Link2,
  MessagesSquare,
  Smartphone,
  Sparkles,
  Terminal,
  TriangleAlert,
  UserPlus,
  Wind,
} from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { NotarityLogo } from "@/components/signature-validator/NotarityLogo";
import { CollaborationShowcase } from "./CollaborationShowcase";
import { DiscussionPreview } from "./DiscussionPreview";
import { ReactMark, ShadcnMark, VercelMark } from "./ToolMarks";

const SECTIONS = [
  { id: "start", label: "How did I start?" },
  { id: "build", label: "How it went" },
  { id: "collaboration", label: "The feature I added" },
  { id: "next", label: "What I'd build next" },
];

const TOOLS = [
  {
    name: "React",
    role: "UI layer",
    mark: ReactMark,
    tone: "bg-[#087ea4]/10 text-[#087ea4]",
  },
  {
    name: "shadcn/ui",
    role: "Owned component primitives",
    mark: ShadcnMark,
    tone: "bg-secondary text-foreground",
  },
  {
    name: "GSAP",
    role: "Reveals and micro-motion",
    mark: Wind,
    tone: "bg-[#0b8f3d]/10 text-[#0b8f3d]",
  },
  {
    name: "Vercel",
    role: "Hosting and preview deploys",
    mark: VercelMark,
    tone: "bg-secondary text-foreground",
  },
  {
    name: "VS Code",
    role: "Editor and project setup",
    mark: FolderTree,
    tone: "bg-[#0065a9]/10 text-[#0065a9]",
  },
  {
    name: "Claude Code",
    role: "Pair-programming in the terminal",
    mark: Terminal,
    tone: "bg-[#c2603c]/10 text-[#c2603c]",
  },
  {
    name: "Claude",
    role: "Drafting the instructions I fed to Claude Code",
    mark: Sparkles,
    tone: "bg-[#c2603c]/10 text-[#c2603c]",
  },
];

const TIMELINE = [
  {
    id: "scaffold",
    title: "Scaffolding the app",
    body: "Set the project up in VS Code, defined the token layer first, then pulled in only the primitives the screens actually needed.",
  },
  {
    id: "path",
    title: "Getting Claude Code onto PATH",
    highlight: "Longest block",
    body: "By far the biggest blocker. Some environment variables pointed at the wrong location, so the CLI never resolved and every invocation failed before it did any work. Untangling PATH took longer than any single feature on the page. Thank you Windows.",
  },
  {
    id: "terminal",
    title: "Terminal instead of the GUI",
    body: "A deliberate choice, not a workaround. I wanted more hands-on time with the terminal setup, so I stayed in the CLI even where the desktop app would have been the faster route.",
  },
  {
    id: "testing",
    title: "Testing on web and mobile",
    body: "Desktop was clean. Mobile showed a few small visualisation defects, a flex row that refused to shrink pushed the status badge and its chevron off-screen, and the same overflow left the PDF dialog looking off-centre and unpolished. Both were quick visual fixes, thanks to tailwind.",
  },
];

const COLLABORATION_POINTS = [
  {
    id: "invite",
    icon: UserPlus,
    title: "Invite the people who actually need it",
    body: "An email field and a send button. Counsel, the counterparty, a colleague in compliance — whoever needs to see this particular result.",
  },
  {
    id: "status",
    icon: Eye,
    title: "See where everyone stands",
    body: "Each face carries a status dot: grey while an invitation is outstanding, green once that person has opened the result. Hovering gives the exact state — “Viewed 12 min ago”.",
  },
  {
    id: "link",
    icon: Link2,
    title: "A quick link to the validation",
    body: "One copyable URL straight to the result, so “is this document really signed?” is something you answer by sending a link instead of asking somebody to run the check again.",
  },
];

const IMPROVEMENTS = [
  {
    id: "account",
    icon: BookmarkCheck,
    title: "Save a validation to your account",
    body: "Keep every result you have run, so a validation becomes a record you can return to, link to and compare against, instead of something that disappears with the tab.",
  },
  {
    id: "batch",
    icon: Files,
    title: "Validate multiple files at once",
    body: "Real cases arrive as a bundle: contract, annexes, powers of attorney. Batch upload with a per-file result list would match how the documents actually turn up.",
  },
  {
    id: "thread",
    icon: MessagesSquare,
    title: "A discussion thread between parties",
    body: "A Confluence-style thread anchored to one signature or seal, so questions between counterparties, the notary and counsel sit next to the evidence rather than in somebody's inbox.",
  },
];

export function ProcessStory() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from("[data-hero-reveal]", {
        opacity: 0,
        y: 12,
        duration: 0.42,
        stagger: 0.06,
        ease: "power3.out",
      });

      // Each block reveals on approach rather than all at once, so a long
      // read-through keeps a sense of progress.
      gsap.utils
        .toArray<HTMLElement>("[data-process-reveal]")
        .forEach((block) => {
          gsap.from(block, {
            opacity: 0,
            y: 14,
            duration: 0.45,
            ease: "power3.out",
            scrollTrigger: { trigger: block, start: "top 90%", once: true },
          });
        });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-40 border-b border-border bg-card/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 w-full max-w-3xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <NotarityLogo />
            <Separator
              orientation="vertical"
              className="hidden !h-5 sm:block"
              decorative
            />
            <span className="hidden truncate text-sm font-medium text-muted-foreground sm:block">
              Process write-up
            </span>
          </div>

          <Button asChild size="sm" variant="outline">
            <Link href="/">
              <ArrowLeft aria-hidden />
              Back to validator
            </Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        <div className="text-center" data-hero-reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <Sparkles className="size-3.5 text-brand" aria-hidden />
            Behind the prototype
          </span>
        </div>

        <h1
          data-hero-reveal
          className="mt-5 text-center text-3xl font-semibold tracking-[-0.02em] text-balance text-foreground sm:text-[38px] sm:leading-[1.15]"
        >
          How I built this prototype
        </h1>

        <p
          data-hero-reveal
          className="mx-auto mt-3.5 max-w-xl text-center text-[15px] leading-relaxed text-pretty text-muted-foreground"
        >
          The stack I picked and why, what actually slowed me down, and where
          I would take the Signature Validator next.
        </p>

        <nav
          data-hero-reveal
          aria-label="Sections"
          className="mt-7 flex flex-wrap justify-center gap-2"
        >
          {SECTIONS.map((section, index) => (
            <Button key={section.id} asChild size="sm" variant="outline">
              <a href={`#${section.id}`}>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {section.label}
              </a>
            </Button>
          ))}
        </nav>

        <div className="mt-14 flex flex-col gap-14 sm:mt-16 sm:gap-16">
          {/* ── 01 ─────────────────────────────────────────────────────── */}
          <Section id="start" index={1} title="How did I start?">
            <Prose data-process-reveal>
              <p>
                I read the task all the way through before opening an editor,
                and decided what &ldquo;done&rdquo; should look like first: a
                clickable prototype of the validation result, not a backend.
                That framing settled everything after it, the signature data is
                a fixture, and all the effort went into the screens. As noted in the assignment. :)
              </p>
              <p>
                For the build I went with React and shadcn/ui, GSAP for the
                motion, and Vercel for hosting. shadcn/ui was the deciding
                factor: its components land in the repository as source rather
                than arriving as a dependency, so I could restyle anything down
                to the token level without fighting a library. That is exactly
                the flexibility a mockup needs.
              </p>
            </Prose>

            <ul
              data-process-reveal
              className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
            >
              {TOOLS.map((tool, index) => (
                <li
                  key={tool.name}
                  className={cn(
                    "flex items-center gap-3 rounded-lg border border-border bg-card px-3.5 py-3",
                    // Odd count: the last card fills the row instead of
                    // leaving a gap beside it.
                    index === TOOLS.length - 1 &&
                      TOOLS.length % 2 === 1 &&
                      "sm:col-span-2"
                  )}
                >
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-lg",
                      tool.tone
                    )}
                  >
                    <tool.mark className="size-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-foreground">
                      {tool.name}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                      {tool.role}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <Callout
              data-process-reveal
              icon={TriangleAlert}
              title="In a real-world scenario this would not be shadcn/ui"
            >
              The components would come from our internal design system, so
              tokens, accessibility work and review are shared with the rest of
              the product instead of being re-litigated per prototype. I chose
              shadcn/ui here precisely because it is shaped like one. A token
              layer plus primitives you own, which keeps that swap largely
              mechanical.
            </Callout>
          </Section>

          {/* ── 02 ─────────────────────────────────────────────────────── */}
          <Section id="build" index={2} title="How it went">
            <Prose data-process-reveal>
              <p>
                The build itself went quickly. The technical setup (unfortunately) did not, and the
                honest version of this story is that my longest stretch of the
                whole task was spent not writing any product code at all.
              </p>
            </Prose>

            <ol data-process-reveal className="mt-6 flex flex-col">
              {TIMELINE.map((step, index) => {
                const isLast = index === TIMELINE.length - 1;

                return (
                  <li
                    key={step.id}
                    className="relative flex gap-4 pb-6 last:pb-0"
                  >
                    {/* Connector, stopping at the final node. */}
                    {!isLast && (
                      <span
                        aria-hidden
                        className="absolute top-7 bottom-0 left-[11px] w-px bg-border"
                      />
                    )}

                    <span
                      aria-hidden
                      className={cn(
                        "relative z-10 mt-0.5 flex size-[22px] shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-semibold",
                        step.highlight
                          ? "bg-warning text-white"
                          : "border border-border bg-card text-muted-foreground"
                      )}
                    >
                      {index + 1}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <p className="text-sm font-medium text-foreground">
                          {step.title}
                        </p>
                        {step.highlight && (
                          <Badge variant="warning">{step.highlight}</Badge>
                        )}
                      </div>
                      <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                        {step.body}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <Callout
              data-process-reveal
              icon={Smartphone}
              title="Checked in a browser, not inferred from the code"
            >
              Both breakpoints were opened and driven for real, which is the
              only reason those mobile defects turned up at all — every one of
              them was invisible in the markup and obvious on a 390&nbsp;px
              screen.
            </Callout>
          </Section>

          {/* ── 03 ─────────────────────────────────────────────────────── */}
          <Section id="collaboration" index={3} title="The feature I added">
            <Prose data-process-reveal>
              <p>
                The brief stops at the validation result. What kept nagging at
                me is what happens straight afterwards: a validated document is
                almost never read by one person alone. So I built a small
                collaboration layer into the top-right corner of the validator,
                the stack of avatars known from Figma or Google Docs, which
                tells you at a glance who else is in this document with you.
              </p>
              <p>
                It exists to answer two questions that otherwise turn into a
                chain of emails. Who else needs to see this validation, and have
                they actually looked at it yet?
              </p>
            </Prose>

            <div data-process-reveal className="mt-6">
              <CollaborationShowcase />
            </div>

            <ul data-process-reveal className="mt-4 flex flex-col gap-3">
              {COLLABORATION_POINTS.map((point) => (
                <li key={point.id}>
                  <Card className="flex items-start gap-3.5 px-4 py-4 sm:px-5">
                    <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                      <point.icon className="size-4" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground">
                        {point.title}
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                        {point.body}
                      </p>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          </Section>

          {/* ── 04 ─────────────────────────────────────────────────────── */}
          <Section id="next" index={4} title="What I'd build next">
            <Prose data-process-reveal>
              <p>
                The prototype stops at a single, one-off validation. The three
                things below are what I would reach for first to turn it into
                something a team could actually work in.
              </p>
            </Prose>

            <ul data-process-reveal className="mt-6 flex flex-col gap-3">
              {IMPROVEMENTS.map((item) => (
                <li key={item.id}>
                  <Card className="flex items-start gap-3.5 px-4 py-4 sm:px-5">
                    <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                      <item.icon className="size-4" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                        {item.body}
                      </p>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>

            <figure data-process-reveal className="mt-8">
              <DiscussionPreview />
              <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Rough sketch of the third idea: a thread hanging off one
                signature row, so the discussion stays attached to the evidence
                it is about.
              </figcaption>
            </figure>
          </Section>
        </div>

        <Separator className="mt-14" decorative />

        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-muted-foreground">
            That is the whole process — back to the thing itself:
          </p>
          <Button asChild>
            <Link href="/">
              <ArrowLeft aria-hidden />
              Open the Signature Validator
            </Link>
          </Button>
        </div>
      </main>
    </div>
  );
}

function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-20">
      <div className="flex items-center gap-3" data-process-reveal>
        <span
          aria-hidden
          className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft font-mono text-xs font-semibold text-brand"
        >
          {String(index).padStart(2, "0")}
        </span>
        <h2
          id={`${id}-heading`}
          className="text-xl font-semibold tracking-[-0.015em] text-foreground"
        >
          {title}
        </h2>
      </div>

      <div className="mt-5">{children}</div>
    </section>
  );
}

/** Body copy block — one measure, consistent rhythm between paragraphs. */
function Prose({
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col gap-3.5 text-[15px] leading-relaxed text-pretty text-muted-foreground"
      {...props}
    >
      {children}
    </div>
  );
}

function Callout({
  icon: Icon,
  title,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
}) {
  return (
    <div
      className="mt-6 flex items-start gap-3.5 rounded-lg border border-border bg-muted/60 px-4 py-4"
      {...props}
    >
      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-card text-muted-foreground ring-1 ring-border">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{title}</p>
        <p className="mt-1.5 text-[13px] leading-relaxed text-pretty text-muted-foreground">
          {children}
        </p>
      </div>
    </div>
  );
}
