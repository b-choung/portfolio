interface CuriositySickerProps {
  stickerKey: string;
  lines: readonly [string, string];
  path: string;
  accent: string;
  center: { x: number; y: number };
  box: { w: number; h: number };
  fontSize: number;
}

/**
 * One sticker inside CuriosityBoard's shared <svg> coordinate system — not a
 * standalone element. The label is real HTML via <foreignObject> (readable,
 * selectable) nested inside the same rotating <g> as its shape, so text and
 * paper rotate together as one rigid sticker, at rest and on hover alike.
 * Decorative only — no role/tabIndex. Both the resting and hover rotation
 * live in the `.sticker-hover-{key}` CSS rule (globals.css), not inline —
 * an inline transform would out-specificity the :hover rule and never
 * visibly change on hover.
 */
export default function CuriositySticker({
  stickerKey,
  lines,
  path,
  accent,
  center,
  box,
  fontSize,
}: CuriositySickerProps) {
  return (
    <g transform={`translate(${center.x} ${center.y})`}>
      <g
        className={`curiosity-sticker-shape sticker-hover-${stickerKey}`}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      >
        <path d={path} fill={`var(${accent})`} stroke="var(--ink)" strokeWidth={1.3} />
        <foreignObject x={-box.w / 2} y={-box.h / 2} width={box.w} height={box.h} style={{ pointerEvents: "none" }}>
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: `${fontSize}px`,
              lineHeight: 1.15,
              color: "var(--ink)",
            }}
          >
            <span>{lines[0]}</span>
            <span>{lines[1]}</span>
          </div>
        </foreignObject>
      </g>
    </g>
  );
}
