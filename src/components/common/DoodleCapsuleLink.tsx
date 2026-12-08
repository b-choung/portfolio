import { ReactNode } from "react";
import Link from "next/link";

interface DoodleCapsuleLinkProps {
  href: string;
  external?: boolean;
  fill: string;
  stroke: string;
  strokeWidth?: number;
  /** Padding/text sizing — differs per CTA (About vs. Visit), so each call
   * site supplies its own instead of the component guessing one size fits
   * both. */
  contentClassName?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Hand-drawn capsule CTA — an irregular wobbly-bordered pill, not a
 * standard UI-library pill button. The border SVG stretches to the link's
 * rendered box via `preserveAspectRatio="none"` (same trick as
 * IrregularHighlight), so one path works at any label length/padding.
 * `isolate` is required on the wrapper: a plain `position: relative`
 * ancestor doesn't start a new stacking context, so the -z-10 border could
 * get pushed behind unrelated page content instead of just behind its own
 * label.
 */
export default function DoodleCapsuleLink({
  href,
  external = false,
  fill,
  stroke,
  strokeWidth = 2,
  contentClassName = "px-6 py-3 text-xs tracking-[0.15em]",
  className = "",
  children,
}: DoodleCapsuleLinkProps) {
  const content = (
    <span
      className={`relative isolate inline-flex items-center gap-2 font-mono uppercase text-ink ${contentClassName}`}
    >
      <svg
        viewBox="0 0 220 56"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-0 -z-10 w-full h-full"
        style={{ pointerEvents: "none" }}
      >
        <path
          d="M18 4 Q110 -3 202 5 Q218 14 215 28 Q218 42 200 50 Q110 58 16 50 Q2 40 4 27 Q1 14 18 4 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
        />
      </svg>
      {children}
    </span>
  );

  const linkClassName = `doodle-capsule-link inline-block ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={linkClassName}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={linkClassName}>
      {content}
    </Link>
  );
}
