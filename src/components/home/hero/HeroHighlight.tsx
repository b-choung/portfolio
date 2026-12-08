import { ReactNode } from "react";

interface HeroHighlightProps {
  children: ReactNode;
  className?: string;
}

/**
 * Irregular hand-painted marker shape behind a single line of heading text —
 * not a rectangle. The path stretches to fill whatever width the text
 * renders at (preserveAspectRatio="none"), so the wavy top/bottom edges
 * scale with it instead of needing per-breakpoint tuning. Reserved for one
 * word in the Hero heading only — not a repeatable text-highlight utility.
 */
export default function HeroHighlight({ children, className = "" }: HeroHighlightProps) {
  return (
    <span className={`relative inline-block isolate ${className}`}>
      <svg
        viewBox="0 0 176 38"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute -inset-2 -z-10 w-[calc(100%+16px)] h-[calc(100%+16px)]"
      >
        <path d="M2 6 Q90 0 174 5 L176 33 Q90 38 2 33Z" fill="var(--butter)" />
      </svg>
      {children}
    </span>
  );
}
