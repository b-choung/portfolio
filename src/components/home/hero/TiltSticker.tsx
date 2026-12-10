"use client";

import { useRef, useState, type ReactNode } from "react";

const BASE_ROTATE = 9;
const HOVER_ROTATE = 13;

export type StickerProps = {
  /** Center of the sticker in HeroPlayground's viewBox units */
  x: number;
  y: number;
  /** Resting angle on screen. The difference from BASE_ROTATE is applied on
   *  the outer group, so the hover/kick keyframes below run unchanged. */
  rotate: number;
  /** Omit to make the sticker mouse-only decoration: no tab stop, hidden
   *  from assistive tech. */
  label?: string;
  children: ReactNode;
};

/**
 * Hover tilts the sticker a little further; click/Enter gives a quick
 * bounce-and-kick back to rest.
 */
export default function TiltSticker({ x, y, rotate, label, children }: StickerProps) {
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
          transition: "transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)",
          transform: kicking ? undefined : `rotate(${hovered ? HOVER_ROTATE : BASE_ROTATE}deg)`,
          animation: kicking
            ? "sticker-kick-code 0.42s cubic-bezier(0.34, 1.56, 0.64, 1)"
            : undefined,
        }}
      >
        {children}
      </g>
    </g>
  );
}
