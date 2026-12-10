"use client";

import type { ReactNode } from "react";
import TiltSticker from "./TiltSticker";
import ScaleSticker from "./ScaleSticker";
import WiggleSticker from "./WiggleSticker";
import Asterisk from "./Asterisk";
import { ButterRays, LimeRays } from "./heroRays";
import {
  CloudBunny,
  CodeWindow,
  CurvedArrow,
  Heart,
  ImageWindow,
  OrbitArc,
  QuestionNote,
  RoundedStar,
  Sparkle,
  SpeechBubble,
} from "./heroShapes";

/** Non-interactive decoration, positioned by its center point. */
function Deco({
  x,
  y,
  rotate = 0,
  scale = 1,
  children,
}: {
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
  children: ReactNode;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}
      aria-hidden="true"
      pointerEvents="none"
    >
      {children}
    </g>
  );
}

/**
 * The hero's interactive graphic, laid out from the approved design
 * reference. Each main
 * shape is its own sticker with the existing hover/click interaction;
 * decorations sit behind or around them and never take pointer events.
 * Nothing moves on its own, and the graphic reads correctly with zero
 * interaction.
 */
export default function HeroPlayground() {
  // From lg up the graphic extends left past its column, matching the
  // approved reference's size at 1280px. Below xl the headline scales with
  // the viewport (HeroContent), so the same ratio holds and the two never meet.
  return (
    <div className="relative w-full max-w-xl mx-auto lg:max-w-none lg:w-[139%] lg:-ml-[39%]">
      <svg viewBox="-10 0 920 770" className="w-full h-auto overflow-visible">
        <defs>
          <pattern
            id="hero-dot-grid"
            width="93"
            height="93"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="0" cy="0" r="3.9" fill="var(--ink)" opacity="0.14" />
          </pattern>
        </defs>

        <rect
          x="-10"
          y="0"
          width="920"
          height="770"
          fill="url(#hero-dot-grid)"
          aria-hidden="true"
          pointerEvents="none"
        />

        <Deco x={378} y={703} rotate={-6} scale={2}>
          <OrbitArc scale={2} />
        </Deco>
        <Deco x={57} y={352} rotate={106}>
          <OrbitArc />
        </Deco>
        <Deco x={443} y={117} rotate={-162} scale={0.57}>
          <OrbitArc scale={0.57} />
        </Deco>
        <Deco x={841} y={437} rotate={-100} scale={0.86}>
          <OrbitArc scale={0.86} dot={false} />
        </Deco>

        <TiltSticker
          x={311}
          y={276}
          rotate={-12}
          label="손그림 코드 창 스티커 — 눌러보면 통통 튕깁니다"
        >
          <CodeWindow />
        </TiltSticker>
        <TiltSticker x={642} y={285} rotate={12}>
          <ImageWindow />
        </TiltSticker>
        <WiggleSticker
          x={174}
          y={514}
          rotate={-12}
          label="손그림 물음표 메모 스티커 — 눌러보면 살짝 반동합니다"
        >
          <QuestionNote />
        </WiggleSticker>
        <ScaleSticker
          x={429}
          y={483}
          rotate={5}
          label="손그림 별 스티커 — 눌러보면 살짝 회전합니다"
        >
          <RoundedStar />
        </ScaleSticker>
        <WiggleSticker x={647} y={518} rotate={8}>
          <SpeechBubble />
        </WiggleSticker>
        <ScaleSticker x={326} y={629} rotate={0}>
          <CloudBunny />
        </ScaleSticker>

        <Deco x={562} y={78} scale={1.1}>
          <Sparkle />
        </Deco>
        <Deco x={115} y={366} scale={0.79}>
          <Sparkle />
        </Deco>
        <Deco x={731} y={124} rotate={12} scale={0.97}>
          <Heart />
        </Deco>
        <Deco x={785} y={425} rotate={12} scale={0.67}>
          <Heart />
        </Deco>
        <ButterRays />
        <LimeRays />
        <Asterisk x={75} y={652} scale={0.9} />

        <Deco x={707} y={621} scale={1.1}>
          <CurvedArrow />
        </Deco>
      </svg>
    </div>
  );
}
