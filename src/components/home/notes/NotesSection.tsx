import SectionWrapper from "@/components/common/SectionWrapper";
import Eyebrow from "@/components/common/Eyebrow";
import { FiArrowUpRight } from "react-icons/fi";
import { personal } from "@/data/personal";

export default function NotesSection() {
  return (
    <SectionWrapper spacing="tight">
      {/* Plain heading — typography and whitespace only, no badge/eyebrow pill */}
      <Eyebrow className="mb-3">Scribbles &amp; Notes</Eyebrow>
      <a
        href={personal.wobbleDoodleUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col md:flex-row md:items-center justify-between gap-4 py-6 border-t border-b border-border"
      >
        <div>
          <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight text-foreground mb-2">
            Wobble Doodle
          </h2>
          <p className="text-muted-foreground max-w-xl">
            A little notebook for thoughts, experiments, and lessons learned along the way.
          </p>
        </div>
        <span className="shrink-0 inline-flex items-center gap-1.5 text-sm font-mono tracking-widest uppercase text-foreground group-hover:gap-2.5 transition-all">
          Visit <FiArrowUpRight size={16} />
        </span>
      </a>
    </SectionWrapper>
  );
}
