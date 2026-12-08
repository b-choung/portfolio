"use client";

import { useRef, useState } from "react";

const BASE_ROTATE = 9;
const HOVER_ROTATE = 13;

/**
 * The playground's largest, central object — reproduces hero-playground.svg's
 * lavender code sticker exactly (position, rotation, path data). Hover tilts
 * it a little further; click/Enter gives a quick bounce-and-kick back to rest.
 */
export default function CodeSticker() {
  const [hovered, setHovered] = useState(false);
  const [kicking, setKicking] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleActivate = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setKicking(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setKicking(false), 420);
  };

  const handleKeyDown = (e: React.KeyboardEvent<SVGGElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleActivate();
    }
  };

  return (
    <g transform="translate(65 62)">
      <g
        role="button"
        tabIndex={0}
        aria-label="손그림 코드 스티커 — 눌러보면 통통 튕깁니다"
        className="sticker-interactive"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={handleActivate}
        onKeyDown={handleKeyDown}
        style={{
          transformBox: "fill-box",
          transformOrigin: "center",
          transition: "transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)",
          transform: kicking ? undefined : `rotate(${hovered ? HOVER_ROTATE : BASE_ROTATE}deg)`,
          animation: kicking
            ? "sticker-kick-code 0.42s cubic-bezier(0.34, 1.56, 0.64, 1)"
            : undefined,
        }}
      >
        <path
          d="M-39 -32 Q0 -44 37 -28 L40 29 Q5 42 -39 29Z"
          fill="var(--lavender)"
          stroke="var(--ink)"
          strokeWidth={1.5}
        />
        <path
          d="M-17 -9 L-28 0 L-17 9 M17 -9 L28 0 L17 9 M6 -17 L-6 17"
          fill="none"
          stroke="var(--ink)"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
}
