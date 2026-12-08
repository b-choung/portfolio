"use client";

import CodeSticker from "./CodeSticker";
import StarSticker from "./StarSticker";
import QuestionSticker from "./QuestionSticker";
import Asterisk from "./Asterisk";

/**
 * The hero's interactive graphic. Reproduces docs/references/hero-playground.svg
 * exactly — viewBox, dot grid, arrow, and each sticker's position/rotation/
 * path data — as a static composition first; every sticker below layers its
 * own independent hover/click interaction on top. Nothing here moves on its
 * own, there's no page-wide pointer tracking, and the graphic reads correctly
 * with zero interaction.
 */
export default function HeroPlayground() {
  return (
    <div className="relative w-full max-w-sm mx-auto lg:max-w-none">
      <svg viewBox="-12 -12 174 234" className="w-full h-auto overflow-visible">
        <defs>
          <pattern
            id="hero-dot-grid"
            width="19"
            height="19"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="0" cy="0" r="0.8" fill="var(--ink)" opacity="0.14" />
          </pattern>
        </defs>

        <rect
          x="-5"
          y="-5"
          width="145"
          height="205"
          fill="url(#hero-dot-grid)"
          aria-hidden="true"
        />

        <path
          d="M75 188 Q112 185 120 155 L113 161 M120 155 L125 165"
          stroke="var(--ink)"
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
          aria-hidden="true"
        />

        <CodeSticker />
        <StarSticker />
        <QuestionSticker />
        <Asterisk />
      </svg>
    </div>
  );
}
