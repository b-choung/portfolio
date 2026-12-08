import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import SectionWrapper from "@/components/common/SectionWrapper";
import Eyebrow from "@/components/common/Eyebrow";
import DoodleUnderline from "@/components/common/DoodleUnderline";
import DoodleCapsuleLink from "@/components/common/DoodleCapsuleLink";
import { personal } from "@/data/personal";

export default function NotesSection() {
  return (
    <SectionWrapper paddingTop="pt-10 md:pt-12" paddingBottom="pb-12 md:pb-14">
      <Eyebrow className="mb-3">Scribbles &amp; Notes</Eyebrow>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 py-6 border-t border-b border-border">
        <div className="md:flex-1 md:min-w-0 md:pr-10">
          <h2 className="relative inline-block font-display font-semibold text-[32px] sm:text-4xl md:text-[42px] tracking-tight text-foreground mb-2">
            Wobble Doodle
            <DoodleUnderline className="absolute left-0 -bottom-2 w-full h-3" />
          </h2>
          <p className="text-muted-foreground max-w-xl mt-3">
            A little notebook for thoughts, experiments, and lessons learned
            along the way.
          </p>
        </div>

        <div className="flex items-center gap-6 md:gap-7 shrink-0">
          <Image
            src="/doodles/doodle-notebook.png"
            alt=""
            width={186}
            height={113}
            className="hidden sm:block w-45 h-auto"
          />
          <DoodleCapsuleLink
            href={personal.wobbleDoodleUrl}
            external
            fill="var(--butter)"
            stroke="var(--ink)"
            contentClassName="px-7 py-3 text-[13px] font-bold tracking-[0.1em]"
          >
            Visit <FiArrowUpRight size={14} aria-hidden="true" />
          </DoodleCapsuleLink>
        </div>
      </div>
    </SectionWrapper>
  );
}
