"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

interface HighlightTextProps {
  children: ReactNode;
  className?: string;
}

/**
 * Inline butter highlighter stroke behind a short phrase. Sweeps in once
 * when scrolled into view; shows fully (no animation) under
 * prefers-reduced-motion. Keep to short, emphasis-worthy phrases — not
 * full sentences or paragraphs.
 */
export default function HighlightText({ children, className = "" }: HighlightTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Deferred out of the synchronous effect body (lint-safe); the CSS
      // @media (prefers-reduced-motion: reduce) rule on .highlight-mark is
      // the real safety net regardless of this state's timing.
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
      { threshold: 0.6 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className={`highlight-mark ${visible ? "highlight-mark--visible" : ""} ${className}`}
    >
      {children}
    </span>
  );
}
