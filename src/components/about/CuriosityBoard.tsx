import CuriositySticker from "./CuriositySticker";

// Copied straight from docs/references/curiosity-board.svg — path, center,
// and font-size per sticker all match that file's own values. `rotate` here
// is documentation only; the actual resting/hover rotation lives in the
// matching .sticker-hover-{key} rule in globals.css (an inline transform
// would out-specificity that rule's :hover state).
const STICKERS = [
  {
    key: "ai-products",
    lines: ["AI-powered", "products"] as const,
    path: "M-72 -26 Q0 -30 73 -24 L70 25 Q0 29 -73 24Z",
    accent: "--lavender",
    rotate: -5,
    center: { x: 85, y: 51 },
    box: { w: 150, h: 58 },
    fontSize: 13,
  },
  {
    key: "creative-coding",
    lines: ["Creative", "coding"] as const,
    path: "M-60 -23 Q0 -27 61 -22 L59 24 Q0 28 -60 22Z",
    accent: "--lime",
    rotate: 6,
    center: { x: 242, y: 55 },
    box: { w: 126, h: 54 },
    fontSize: 13,
  },
  {
    key: "developer-experience",
    lines: ["Developer", "experience"] as const,
    path: "M-72 -25 Q0 -29 73 -24 L70 24 Q0 29 -73 25Z",
    accent: "--peach",
    rotate: 3,
    center: { x: 90, y: 132 },
    box: { w: 150, h: 56 },
    fontSize: 12,
  },
  {
    key: "llm-automation",
    lines: ["LLMs &", "Automation"] as const,
    path: "M-56 -25 Q0 -30 57 -24 L55 25 Q0 29 -56 24Z",
    accent: "--butter",
    rotate: -7,
    center: { x: 246, y: 140 },
    box: { w: 118, h: 56 },
    fontSize: 12,
  },
] as const;

/**
 * Reproduces docs/references/curiosity-board.svg exactly as one svg sharing
 * its 320x220 coordinate system — every sticker, the center star, the arrow,
 * and the dot grid scale together, so relative position/size/rotation stay
 * correct at any rendered width (max 680px, left-aligned, never full-bleed).
 */
export default function CuriosityBoard() {
  return (
    <div className="w-full max-w-170">
      <svg viewBox="0 0 320 220" className="w-full h-auto">
        <defs>
          <pattern
            id="curiosity-dots"
            x="8"
            y="5"
            width="19"
            height="19"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="0" cy="0" r={0.7} fill="var(--ink)" opacity={0.13} />
          </pattern>
        </defs>
        <rect
          width={320}
          height={220}
          fill="url(#curiosity-dots)"
          aria-hidden="true"
        />

        {STICKERS.map((s) => (
          <CuriositySticker
            key={s.key}
            stickerKey={s.key}
            lines={s.lines}
            path={s.path}
            accent={s.accent}
            center={s.center}
            box={s.box}
            fontSize={s.fontSize}
          />
        ))}

        <path
          d="M171 84 L175 94 L185 98 L175 102 L171 112 L167 102 L157 98 L167 94Z"
          fill="var(--paper)"
          stroke="var(--ink)"
          strokeWidth={1.2}
          aria-hidden="true"
        />

        <path
          d="M25 182 Q45 202 83 190 L74 185 M83 190 L77 199"
          stroke="var(--ink)"
          strokeWidth={1.3}
          strokeLinecap="round"
          fill="none"
          aria-hidden="true"
        />

        <foreignObject
          x={88}
          y={186}
          width={190}
          height={28}
          style={{ pointerEvents: "none" }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: "var(--font-hand)",
              fontSize: "13px",
              color: "var(--muted-foreground)",
            }}
          >
            always something new to learn...
          </p>
        </foreignObject>
      </svg>
    </div>
  );
}
