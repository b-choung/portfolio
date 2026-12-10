import type { ReactNode } from "react";

/**
 * Path data from the hero illustration SVG assets (the two windows' straight edges
 * are redrawn slightly bowed to read as hand-drawn). Fills are lighter,
 * watercolor-like washes of the brand pastels (approved reference), so the
 * ink outlines carry the shape. Each shape is re-centered on its own viewBox
 * so the stickers and decorations can position it by its center point.
 */
export const WASH = {
  lavender: "#E8DEFB",
  lilac: "#F1ECFA",
  butter: "#FAEFC2",
  lime: "#DCEFC5",
  peach: "#F8D3CD",
} as const;

export const STROKE = {
  stroke: "#292722",
  strokeWidth: 4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function Centered({ w, h, children }: { w: number; h: number; children: ReactNode }) {
  return (
    <g transform={`translate(${-w / 2} ${-h / 2})`} {...STROKE}>
      {children}
    </g>
  );
}

/**
 * Rounded rectangle whose sides bow a little, like a box drawn by hand.
 * `bow` is [top, right, bottom, left]: each side's control-point offset
 * outward (negative bows inward); the side itself moves about half that.
 */
function wobblyRect(x: number, y: number, w: number, h: number, r: number, bow: number[]) {
  const [t, rt, b, l] = bow;
  const X = x + w;
  const Y = y + h;
  return [
    `M${x + r} ${y}`,
    `Q${x + w * 0.45} ${y - t} ${X - r} ${y}`,
    `Q${X} ${y} ${X} ${y + r}`,
    `Q${X + rt} ${y + h * 0.55} ${X} ${Y - r}`,
    `Q${X} ${Y} ${X - r} ${Y}`,
    `Q${x + w * 0.55} ${Y + b} ${x + r} ${Y}`,
    `Q${x} ${Y} ${x} ${Y - r}`,
    `Q${x - l} ${y + h * 0.45} ${x} ${y + r}`,
    `Q${x} ${y} ${x + r} ${y}Z`,
  ].join("");
}

export const CodeWindow = () => (
  <Centered w={280} h={240}>
    <path d={wobblyRect(8, 8, 264, 224, 50, [6, -4, 5, 4])} fill={WASH.lavender} />
    <path d="M10 66Q120 60 270 68" fill="none" />
    <g fill="#292722" stroke="none">
      <circle cx="39" cy="38" r="7" />
      <circle cx="71" cy="38" r="7" />
      <circle cx="103" cy="38" r="7" />
    </g>
    <path
      d="M106 104L69 139L106 174M174 104L211 139L174 174M153 91L126 187"
      fill="none"
      strokeWidth={9}
    />
  </Centered>
);

export const ImageWindow = () => (
  <Centered w={260} h={220}>
    <path d={wobblyRect(8, 8, 244, 204, 34, [-5, 5, 4, -4])} fill="#FBF8F1" />
    <g fill="#292722" stroke="none">
      <circle cx="35" cy="30" r="5" />
      <circle cx="54" cy="30" r="5" />
      <circle cx="73" cy="30" r="5" />
    </g>
    {/* Bottom side stays straight so the hills' base lines up with it. */}
    <path d={wobblyRect(25, 53, 210, 141, 23, [4, -3, 0, 3])} fill={WASH.lilac} />
    <circle cx="179" cy="91" r="19" fill={WASH.butter} />
    <path
      d="M26 157Q52 138 75 116Q88 106 99 120Q121 141 140 155Q151 145 164 139Q178 130 191 144Q213 160 232 179Q229 194 209 194H49Q26 194 26 174Z"
      fill={WASH.lime}
    />
  </Centered>
);

export const QuestionNote = () => (
  <Centered w={190} h={160}>
    <path
      d="M9 70Q9 24 57 12Q119 -1 160 27Q184 47 181 92Q179 135 132 145L66 151Q10 145 9 70Z"
      fill={WASH.butter}
    />
    <path
      d="M73 55Q75 32 99 34Q124 35 124 55Q124 69 108 78Q96 85 96 101"
      fill="none"
      strokeWidth={9}
    />
    <circle cx="96" cy="121" r="6" fill="#292722" stroke="none" />
  </Centered>
);

export const RoundedStar = () => (
  <Centered w={160} h={170}>
    <path
      d="M92 12Q105 -1 108 17L111 61L148 91Q159 102 144 108L100 120L61 157Q49 168 48 151L47 110L13 82Q0 70 17 65L65 58Z"
      fill={WASH.lime}
    />
  </Centered>
);

export const SpeechBubble = () => (
  <Centered w={190} h={155}>
    <path
      d="M16 70C16 27 52 9 96 9S181 35 181 76S144 133 99 133Q79 133 61 125L31 146Q20 151 25 138L35 114Q16 98 16 70Z"
      fill={WASH.peach}
    />
    <g fill="#292722" stroke="none">
      <circle cx="62" cy="72" r="7" />
      <circle cx="98" cy="72" r="7" />
      <circle cx="134" cy="72" r="7" />
    </g>
  </Centered>
);

export const CloudBunny = () => (
  <Centered w={155} h={135}>
    <path
      d="M13 92Q8 64 42 58Q34 13 54 8Q77 3 84 48Q98 22 115 38Q126 48 118 65Q147 73 146 99Q146 126 105 127H49Q13 128 13 92Z"
      fill="#FBF8F1"
    />
    <g fill="#292722" stroke="none">
      <circle cx="65" cy="88" r="5" />
      <circle cx="93" cy="88" r="5" />
    </g>
  </Centered>
);

export const Sparkle = () => (
  <Centered w={85} h={100}>
    <path d="M42 7Q48 38 78 50Q49 59 42 93Q34 61 7 50Q35 39 42 7Z" fill={WASH.butter} />
  </Centered>
);

export const Heart = () => (
  <Centered w={85} h={80}>
    <path d="M42 70Q8 47 8 25Q8 2 29 9Q40 12 43 24Q57 2 71 13Q94 34 42 70Z" fill={WASH.peach} />
  </Centered>
);

export const AsteriskMark = () => (
  <Centered w={70} h={70}>
    <path d="M35 7V63M11 21L59 49M11 49L59 21" fill="none" stroke="#9B83CB" strokeWidth={6} />
  </Centered>
);

export const CurvedArrow = () => (
  <Centered w={180} h={135}>
    <path d="M7 126Q112 120 166 12M141 26L168 9L175 40" fill="none" />
  </Centered>
);

/** Pass `scale` (the instance's Deco scale) so every arc keeps the same
 *  on-screen stroke weight, matching the approved reference. */
export const OrbitArc = ({ scale = 1, dot = true }: { scale?: number; dot?: boolean }) => (
  <Centered w={220} h={95}>
    <path d="M8 8Q87 108 207 49" fill="none" stroke="#CDBBFA" strokeWidth={5 / scale} />
    {dot && (
      <circle cx="207" cy="49" r={10 / scale} fill="#F5F1E8" stroke="#CDBBFA" strokeWidth={5 / scale} />
    )}
  </Centered>
);
