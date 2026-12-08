import Doodle from "@/components/common/Doodle";
import DoodleAnnotation from "@/components/common/DoodleAnnotation";

/**
 * No real photo exists, so this isn't a fabricated one — it's a small
 * Polaroid-framed abstract composition in the brand palette instead.
 * No face, no mascot, just shapes + a hand-lettered caption.
 */
export default function AboutPortrait() {
  return (
    <div className="relative inline-block -rotate-3">
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-butter/70 -rotate-2" aria-hidden />

      <div className="bg-white p-3 pb-9 border border-line shadow-sm">
        <div className="accent-lavender relative w-56 h-56 md:w-64 md:h-64 bg-(--accent-bg) overflow-hidden flex items-center justify-center">
          <Doodle variant="circle" width={120} className="absolute text-ink/15" />
          <Doodle variant="star" width={34} className="absolute top-6 right-8 text-butter" />
          <Doodle variant="scribble" width={60} className="absolute bottom-8 left-6 text-ink/25" />
          <span className="font-hand text-4xl text-ink">{"</>"}</span>
        </div>
        <DoodleAnnotation className="block text-center text-sm mt-3" rotate={-1}>
          currently debugging something, probably.
        </DoodleAnnotation>
      </div>
    </div>
  );
}
