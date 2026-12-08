"use client";

import { useRef, useState } from "react";

/**
 * Small hand-drawn asterisk — reproduces hero-playground.svg's position and
 * path data exactly. No fill shape of its own, so an invisible hit-circle
 * widens the hover/click/focus target. Hover or click/Enter gives a short
 * rotation back to rest.
 */
export default function Asterisk() {
  const [spinning, setSpinning] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleActivate = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setSpinning(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setSpinning(false), 320);
  };

  const handleKeyDown = (e: React.KeyboardEvent<SVGGElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleActivate();
    }
  };

  return (
    <g transform="translate(108 27)">
      <g
        role="button"
        tabIndex={0}
        aria-label="손그림 별표 — 눌러보면 살짝 회전합니다"
        className="sticker-interactive"
        onMouseEnter={handleActivate}
        onClick={handleActivate}
        onKeyDown={handleKeyDown}
        style={{
          transformBox: "fill-box",
          transformOrigin: "center",
          transition: "transform 0.2s ease-out",
          animation: spinning ? "sticker-spin-asterisk 0.32s ease-out" : undefined,
        }}
      >
        <circle r={14} fill="transparent" />
        <path
          d="M-8 0 L8 0 M0 -8 L0 8 M-6 -6 L6 6 M6 -6 L-6 6"
          stroke="var(--ink)"
          strokeWidth={1.7}
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}
