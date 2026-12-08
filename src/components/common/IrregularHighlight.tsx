import { ReactNode } from "react";

interface IrregularHighlightProps {
  children: ReactNode;
  color?: string;
  className?: string;
}

/**
 * Irregular hand-painted marker shape behind a short phrase — not a
 * rectangle. The path stretches to fill whatever width the text renders at
 * (preserveAspectRatio="none"), so the wavy top/bottom edges scale with it
 * instead of needing per-breakpoint tuning. `isolate` on the wrapper is
 * required: a plain `position: relative` ancestor doesn't start a new
 * stacking context, so the -z-10 highlight can get pushed behind unrelated
 * page content instead of just behind its own text.
 */
export default function IrregularHighlight({
  children,
  color = "var(--butter)",
  className = "",
}: IrregularHighlightProps) {
  return (
    <span className={`relative inline-block isolate ${className}`}>
      <svg
        viewBox="0 0 176 38"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute -inset-2 -z-10 w-[calc(100%+16px)] h-[calc(100%+16px)]"
      >
        <path d="M2 6 Q90 0 174 5 L176 33 Q90 38 2 33Z" fill={color} />
      </svg>
      {children}
    </span>
  );
}
