"use client";

import { useEffect, useRef, useState } from "react";

type DoodleVariant = "underline" | "circle" | "star" | "arrow" | "scribble" | "arc";

interface DoodleProps {
  variant: DoodleVariant;
  className?: string;
  color?: string;
  width?: number;
}

const PATHS: Record<DoodleVariant, { viewBox: string; d: string }> = {
  underline: {
    viewBox: "0 0 160 16",
    d: "M2 11C28 6 52 4 80 6C108 8 132 6 158 9",
  },
  circle: {
    viewBox: "0 0 60 60",
    d: "M30 5C44 4 54 14 55 29C56 45 44 55 29 55C15 55 4 44 5 28C6 13 17 6 30 5Z",
  },
  star: {
    viewBox: "0 0 40 40",
    d: "M20 2C20 11 22 17 20 20C22 23 20 29 20 38C18 29 16 23 18 20C16 17 18 11 20 2Z M2 20C11 20 17 18 20 20C23 18 29 20 38 20C29 22 23 24 20 20C17 24 11 22 2 20Z",
  },
  arrow: {
    viewBox: "0 0 70 40",
    d: "M3 8C22 6 44 10 62 22M62 22C57 20 51 20 46 23M62 22C61 17 60 13 61 8",
  },
  scribble: {
    viewBox: "0 0 90 20",
    d: "M2 14C12 4 18 16 28 8C38 1 44 18 54 9C64 1 70 15 88 7",
  },
  arc: {
    viewBox: "0 0 100 14",
    d: "M2 11 Q50 2 98 9",
  },
};

/**
 * Small hand-drawn SVG accent — not a charted shape, just a wobbly stroke.
 * Draws itself in once on scroll-into-view, then stays put. Decorative only:
 * aria-hidden, pointer-events: none, and a no-animation fallback for
 * prefers-reduced-motion.
 */
export default function Doodle({ variant, className = "", color = "currentColor", width = 120 }: DoodleProps) {
  const ref = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);
  const { viewBox, d } = PATHS[variant];
  const [, , vbWidth, vbHeight] = viewBox.split(" ").map(Number);
  const height = width * (vbHeight / vbWidth);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Defer out of the synchronous effect body (lint-safe) — this is a
      // client-only effect either way, so there's no SSR/hydration mismatch
      // risk the way a lazy useState initializer would have.
      queueMicrotask(() => setVisible(true));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      width={width}
      height={height}
      className={className}
      aria-hidden="true"
      style={{ pointerEvents: "none", overflow: "visible" }}
    >
      <path
        className="doodle-stroke"
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        style={{
          strokeDasharray: 1,
          strokeDashoffset: visible ? 0 : 1,
          transition: "stroke-dashoffset 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
    </svg>
  );
}
