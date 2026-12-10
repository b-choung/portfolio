"use client";

import { useRef, useState } from "react";
import type { StickerProps } from "./TiltSticker";

const BASE_ROTATE = -10;

/**
 * Hover gives a gentle scale-up; click/Enter gives a short kick-rotation
 * back to rest.
 */
export default function ScaleSticker({ x, y, rotate, label, children }: StickerProps) {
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
    <g transform={`translate(${x} ${y}) rotate(${rotate - BASE_ROTATE})`}>
      <g
        {...(label
          ? { role: "button", tabIndex: 0, "aria-label": label, onKeyDown: handleKeyDown }
          : { "aria-hidden": true })}
        className="sticker-interactive"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={handleActivate}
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
        {children}
      </g>
    </g>
  );
}
