import DoodleAnnotation from "@/components/common/DoodleAnnotation";

/**
 * The playground's handwritten caption — kept as real HTML text (not SVG
 * `<text>`) so it loads the hand font and stays selectable/readable, same
 * as every other DoodleAnnotation use on this site. Positioned to sit near
 * the curved arrow drawn inside HeroPlayground's SVG, which points up at
 * the stickers.
 */
export default function PlaygroundAnnotation() {
  return (
    <DoodleAnnotation className="absolute left-[8%] bottom-0 text-sm md:text-base" rotate={-2}>
      go on, play a little!
    </DoodleAnnotation>
  );
}
