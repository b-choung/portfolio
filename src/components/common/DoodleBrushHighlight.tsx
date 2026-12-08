import { ReactNode } from "react";

interface DoodleBrushHighlightProps {
  children: ReactNode;
  color?: string;
  className?: string;
}

/**
 * Hand-painted marker-brush highlight — three overlapping stroked passes
 * (round caps, varying curve/thickness) instead of a single flat shape, so
 * the ends look rounded and irregular rather than a rotated rectangle. Path
 * matches the approved doodle-highlight-*.svg assets (public/doodles/)
 * exactly. `preserveAspectRatio="none"` stretches it to the text's actual
 * rendered box, same technique as IrregularHighlight — kept as a separate
 * component (not a variant of IrregularHighlight) since that component is
 * also used on Hero/About, which this phase must not touch.
 */
export default function DoodleBrushHighlight({
  children,
  color = "var(--butter)",
  className = "",
}: DoodleBrushHighlightProps) {
  return (
    <span className={`relative inline-block isolate ${className}`}>
      <svg
        viewBox="0 0 260 48"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute -inset-2 -z-10 w-[calc(100%+16px)] h-[calc(100%+16px)]"
      >
        <path
          d="M12 17 Q80 7 145 12 T248 13 M10 25 Q95 20 150 24 T250 23 M17 33 Q120 30 245 32"
          fill="none"
          stroke={color}
          strokeWidth={18}
          strokeLinecap="round"
        />
      </svg>
      {children}
    </span>
  );
}
