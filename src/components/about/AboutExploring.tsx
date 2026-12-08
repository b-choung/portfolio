import SectionWrapper from "@/components/common/SectionWrapper";
import Eyebrow from "@/components/common/Eyebrow";
import CuriosityBoard from "./CuriosityBoard";

/** A free, visual "curiosity board" — the one section on this page allowed
 * to feel scattered rather than structured. */
export default function AboutExploring() {
  return (
    <SectionWrapper spacing="loose">
      <header className="mb-10 md:mb-14 max-w-xl">
        <Eyebrow className="mb-4">CURRENTLY EXPLORING</Eyebrow>
        <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight text-ink mb-3">
          Curiosity in progress.
        </h2>
        <p className="text-muted-foreground">Things I&apos;m learning, tinkering with, and asking questions about.</p>
      </header>

      <CuriosityBoard />
    </SectionWrapper>
  );
}
