"use client";

import { useRef, useState } from "react";

const BASE_ROTATE = -12;

/**
 * Butter question sticker — reproduces hero-playground.svg's position/
 * rotation/path data exactly. Hover gives a small left-right wiggle (a
 * finite 2-iteration keyframe, not an infinite loop); click/Enter gives a
 * short kick back to rest.
 */
export default function QuestionSticker() {
  const [wiggling, setWiggling] = useState(false);
  const [kicking, setKicking] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handleActivate = () => {
    if (reduceMotion()) return;
    setKicking(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setKicking(false), 380);
  };

  const handleMouseEnter = () => {
    if (!reduceMotion()) setWiggling(true);
  };

  const handleKeyDown = (e: React.KeyboardEvent<SVGGElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleActivate();
    }
  };

  const animation = kicking
    ? "sticker-kick-question 0.38s cubic-bezier(0.34, 1.56, 0.64, 1)"
    : wiggling
      ? "sticker-wiggle-question 0.5s ease-in-out 2"
      : undefined;

  return (
    <g transform="translate(37 147)">
      <g
        role="button"
        tabIndex={0}
        aria-label="손그림 물음표 스티커 — 눌러보면 살짝 반동합니다"
        className="sticker-interactive"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setWiggling(false)}
        onAnimationEnd={() => setWiggling(false)}
        onClick={handleActivate}
        onKeyDown={handleKeyDown}
        style={{
          transformBox: "fill-box",
          transformOrigin: "center",
          transition: "transform 0.2s ease-out",
          transform: animation ? undefined : `rotate(${BASE_ROTATE}deg)`,
          animation,
        }}
      >
        <path
          d="M-27 -18 Q2 -24 29 -18 L26 20 Q0 26 -28 18Z"
          fill="var(--butter)"
          stroke="var(--ink)"
          strokeWidth={1.4}
        />
        <text
          x="0"
          y="9"
          textAnchor="middle"
          fontFamily="var(--font-mono)"
          fontSize={25}
          fill="var(--ink)"
        >
          ?
        </text>
      </g>
    </g>
  );
}
