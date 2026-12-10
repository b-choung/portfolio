"use client";

import { useRef, useState } from "react";
import type { StickerProps } from "./TiltSticker";

const BASE_ROTATE = -12;

/**
 * Hover gives a small left-right wiggle (a finite 2-iteration keyframe, not
 * an infinite loop); click/Enter gives a short kick back to rest.
 */
export default function WiggleSticker({ x, y, rotate, label, children }: StickerProps) {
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
    <g transform={`translate(${x} ${y}) rotate(${rotate - BASE_ROTATE})`}>
      <g
        {...(label
          ? { role: "button", tabIndex: 0, "aria-label": label, onKeyDown: handleKeyDown }
          : { "aria-hidden": true })}
        className="sticker-interactive"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setWiggling(false)}
        onAnimationEnd={() => setWiggling(false)}
        onClick={handleActivate}
        style={{
          transformBox: "fill-box",
          transformOrigin: "center",
          transition: "transform 0.2s ease-out",
          transform: animation ? undefined : `rotate(${BASE_ROTATE}deg)`,
          animation,
        }}
      >
        {children}
      </g>
    </g>
  );
}
