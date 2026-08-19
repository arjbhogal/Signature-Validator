import { cn } from "@/lib/utils";

/**
 * notarity wordmark.
 *
 * The repository ships no brand assets, so this is a restrained placeholder
 * built from the design tokens: a seal glyph plus the lowercase wordmark.
 * Swapping in a real SVG later only touches this file.
 */
export function NotarityLogo({
  className,
  showWordmark = true,
}: {
  className?: string;
  showWordmark?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        aria-hidden
        className="relative flex size-7 items-center justify-center rounded-[7px] bg-primary"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="size-4 text-primary-foreground"
        >
          <path
            d="M12 2.75 19.25 6v5.5c0 4.32-2.94 7.62-7.25 9.75-4.31-2.13-7.25-5.43-7.25-9.75V6L12 2.75Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="m8.9 11.9 2.2 2.2 4-4.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {showWordmark && (
        <span className="text-[17px] font-semibold tracking-[-0.02em] text-foreground">
          notarity
        </span>
      )}
    </span>
  );
}
