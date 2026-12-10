import Doodle from "@/components/common/Doodle";
import IrregularHighlight from "@/components/common/IrregularHighlight";

/**
 * Hero's left column — plain HTML/CSS, no client state. Reproduces the
 * approved reference 1:1: eyebrow, a four-line slogan (unchanged, not
 * rewrapped), one highlighted word, one scribble underline, supporting
 * copy, a single CTA, and a bottom caption.
 */
export default function HeroContent() {
  return (
    <div>
      <p className="font-mono text-[11px] md:text-xs tracking-[0.2em] text-muted-foreground mb-5">
        HELLO, INTERNET!
      </p>

      <h1 className="font-display font-bold text-[42px] sm:text-[48px] md:text-[64px] lg:text-[5.9375vw] xl:text-[76px] leading-[1.05] tracking-tight text-ink">
        <IrregularHighlight className="px-1">Professionally</IrregularHighlight>
        <br />
        curious.
        <br />
        Occasionally
        <br />
        <span className="relative inline-block">
          wobbly.
          <Doodle
            variant="arc"
            width={150}
            className="absolute left-0 -bottom-2 w-[85%] h-auto text-lavender-stroke"
          />
        </span>
      </h1>

      <p className="mt-8 text-ink text-lg md:text-xl leading-relaxed">
        A little bit of code,
        <br />a little bit of whimsy.
      </p>

      <a
        href="#work"
        className="mt-10 inline-flex items-center gap-2 rounded-md bg-primary text-primary-foreground text-sm font-medium px-6 py-3.5 hover:opacity-90 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        Explore my work <span aria-hidden="true">↘</span>
      </a>

      <p className="mt-14 md:mt-16 font-mono text-[11px] tracking-[0.15em] text-muted-foreground">
        FRONTEND DEVELOPER / CREATIVE THINKER
      </p>
    </div>
  );
}
