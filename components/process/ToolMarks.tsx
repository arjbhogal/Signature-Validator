/**
 * Brand marks for the tool grid on the process page.
 *
 * Only logos that are purely geometric are redrawn here (React's atom,
 * shadcn/ui's two slashes, Vercel's triangle) so nothing is approximated from
 * memory. The remaining tools are represented by a lucide glyph in the brand's
 * colour — see `TOOLS` in `ProcessStory.tsx`.
 */

export function ReactMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="2.05" fill="currentColor" />
      <g fill="none" stroke="currentColor" strokeWidth="1.1">
        <ellipse cx="12" cy="12" rx="11" ry="4.2" />
        <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse
          cx="12"
          cy="12"
          rx="11"
          ry="4.2"
          transform="rotate(120 12 12)"
        />
      </g>
    </svg>
  );
}

export function ShadcnMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" className={className} aria-hidden>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="25"
        strokeLinecap="round"
      >
        <path d="M208 128 128 208" />
        <path d="M192 40 40 192" />
      </g>
    </svg>
  );
}

export function VercelMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 3 22.5 21H1.5Z" fill="currentColor" />
    </svg>
  );
}
