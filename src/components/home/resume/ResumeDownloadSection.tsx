import Image from "next/image";
import SectionWrapper from "@/components/common/SectionWrapper";
import ResumeDownloadCta from "./ResumeDownloadCta";

/**
 * A compact editorial row between Notes and Contact — the illustration
 * sits on the left this time (Notes' is on the right) for a little visual
 * variation. Only a bottom rule, not top+bottom like Notes — Notes' own
 * border-b already separates the two rows, so a border-t here would just
 * double that line. Not a card, not a hero: just a quiet bridge from
 * "here's my work" to "here's the short version, and here's how to reach
 * me."
 *
 * Grid, not flex: `grid-cols-[auto_1fr]` → `sm:grid-cols-[auto_1fr_auto]`
 * lets the CTA fall onto its own row under the text column on mobile
 * (col-start-2, so it doesn't sit flush under the illustration) and back
 * onto the same row as a third column at sm and up — no duplicated markup
 * for the two layouts.
 */
export default function ResumeDownloadSection() {
  return (
    <SectionWrapper paddingTop="md:pt-0" paddingBottom="pb-10 md:pb-12">
      <div className="grid grid-cols-[auto_1fr] sm:grid-cols-[auto_1fr_auto] items-center gap-x-6 sm:gap-x-8 gap-y-4 py-6 border-b border-border">
        <Image
          src="/images/resume/resume-compact.svg"
          alt=""
          aria-hidden="true"
          width={120}
          height={120}
          className="w-18 md:w-22 lg:w-27 h-auto shrink-0 pointer-events-none"
        />

        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground mb-1.5">
            The Short Version
          </p>
          <h2 className="font-display font-bold text-[28px] md:text-[32px] lg:text-4xl tracking-tight text-ink mb-1.5">
            Prefer the short story?
          </h2>
          <p className="text-muted-foreground text-sm md:text-base">
            조금 더 간결한 버전의 제 이야기.
          </p>
        </div>

        <ResumeDownloadCta className="col-start-2 sm:col-start-3 justify-self-start sm:justify-self-end" />
      </div>
    </SectionWrapper>
  );
}
