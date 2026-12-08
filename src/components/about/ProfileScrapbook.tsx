import Image from "next/image";
import AboutPortrait from "./AboutPortrait";

/**
 * The right-column "scrapbook" composition for the About Hero — the
 * existing polaroid (AboutPortrait, untouched) plus a handwritten
 * annotation, two sparkle doodles, and a sticky note, all anchored to the
 * photo's own box so the group reads as one intentional composition
 * instead of separately floating decorations. Scoped to the About Hero
 * only — nothing here is shared with other pages.
 *
 * Positioning breakpoint matches AboutPortrait's own photo-size switch
 * (`md:`, not `sm:`) so the sticky note stays aligned to the actual photo
 * box instead of a mismatched middle breakpoint.
 */
export default function ProfileScrapbook() {
  return (
    <div className="relative inline-block mt-8 mb-37.5 mr-3 md:mt-9 md:mb-45 md:mr-5">
      {/* Handwritten annotation, just above the photo's top-left corner */}
      <p
        className="absolute -top-7 left-3 font-hand text-ink text-2xl md:text-[28px] z-10"
        style={{ transform: "rotate(-7deg)" }}
      >
        yep, that&apos;s me!
      </p>

      <AboutPortrait />

      {/* Sparkle doodles framing the photo */}
      <Image
        src="/images/about/doodles/sparkle-butter.svg"
        alt=""
        aria-hidden="true"
        width={48}
        height={48}
        className="absolute -top-3 -right-3 w-8 md:w-10 h-auto pointer-events-none rotate-6"
      />
      <Image
        src="/images/about/doodles/sparkle-lavender.svg"
        alt=""
        aria-hidden="true"
        width={48}
        height={48}
        className="hidden sm:block absolute bottom-17 md:bottom-19 -left-3 w-5 h-auto pointer-events-none"
      />

      {/* Sticky note — positioned from the top so it always clears the photo
          caption below it, regardless of the photo's own rotated bounding
          box (CSS transforms don't move sibling layout, so `top` measured
          from the wrapper's own top edge stays accurate across
          breakpoints, unlike anchoring from `bottom`). */}
      <div
        className="absolute top-73 md:top-81 -right-4 w-48 md:w-52 bg-butter p-4 shadow-sm"
        style={{ transform: "rotate(4deg)" }}
      >
        <Image
          src="/images/about/doodles/heart-peach.svg"
          alt=""
          aria-hidden="true"
          width={40}
          height={38}
          className="absolute top-2.5 right-2.5 w-5 h-auto pointer-events-none"
        />
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground mb-1.5">
          Current Status
        </p>
        <p className="font-hand text-ink text-xl md:text-[22px] leading-[1.25]">
          Learning, making,
          <br />
          and figuring things out.
        </p>
      </div>
    </div>
  );
}
