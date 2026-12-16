import Image from "next/image";
import DoodleAnnotation from "@/components/common/DoodleAnnotation";

/** A small Polaroid-framed portrait, slightly tilted, with a hand-lettered caption. */
export default function AboutPortrait() {
  return (
    <div className="relative inline-block -rotate-3">
      <div
        className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-butter/70 -rotate-2"
        aria-hidden
      />

      <div className="bg-white p-3 pb-9 border border-line shadow-sm">
        <div className="relative w-56 h-56 md:w-64 md:h-64 overflow-hidden">
          <Image
            src="/attachments/selfie/bchoung.jpg"
            alt="a portrait of the author"
            fill
            sizes="(min-width: 768px) 256px, 224px"
            className="object-cover"
          />
        </div>
        <DoodleAnnotation
          className="block text-center text-sm mt-3"
          rotate={-1}
        >
          currently debugging something, probably.
        </DoodleAnnotation>
      </div>
    </div>
  );
}
