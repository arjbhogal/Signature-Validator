import type { Metadata } from "next";

import { ProcessStory } from "@/components/process/ProcessStory";

export const metadata: Metadata = {
  title: "How I built this · Signature Validator",
  description:
    "The process behind the Signature Validator prototype: the stack and why, the blockers along the way, and what I would build next.",
};

export default function ProcessPage() {
  return <ProcessStory />;
}
