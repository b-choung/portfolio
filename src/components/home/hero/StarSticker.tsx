"use client";

import { useRef, useState } from "react";

const BASE_ROTATE = -10;

/**
 * Lime four-point star — reproduces hero-playground.svg's position/rotation/
 * path data exactly. Hover gives a gentle scale-up; click/Enter gives a
 * short kick-rotation back to rest.
 */
export default function StarSticker() {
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
    <g transform="translate(112 124)">
      <g
        role="button"
        tabIndex={0}
        aria-label="손그림 별 스티커 — 눌러보면 살짝 회전합니다"
        className="sticker-interactive"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={handleActivate}
        onKeyDown={handleKeyDown}
        style={{
          transformBox: "fill-box",
          transformOrigin: "center",
          transition: "transform 0.2s ease-out",
          transform: kicking
            ? undefined
            : `rotate(${BASE_ROTATE}deg) scale(${hovered ? 1.12 : 1})`,
          animation: kicking
            ? "sticker-kick-star 0.42s cubic-bezier(0.34, 1.56, 0.64, 1)"
            : undefined,
        }}
      >
        <path
          d="M0 -25 L7 -7 L25 0 L7 7 L0 25 L-7 7 L-25 0 L-7 -7Z"
          fill="var(--lime)"
          stroke="var(--ink)"
          strokeWidth={1.4}
        />
      </g>
    </g>
  );
}
