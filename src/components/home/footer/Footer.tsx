import { FiGithub, FiBookOpen } from "react-icons/fi";
import SectionWrapper from "@/components/common/SectionWrapper";
import DoodleWaveDivider from "@/components/common/DoodleWaveDivider";
import DoodleUnderline from "@/components/common/DoodleUnderline";
import { personal } from "@/data/personal";

/** Closing row for the home page — a hand-drawn wavy rule instead of the
 * plain straight divider previously inside ContactSection. */
export default function Footer() {
  return (
    <SectionWrapper spacing="tight" className="pt-0">
      <DoodleWaveDivider className="w-full h-3 mb-10 md:mb-12" />

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="relative inline-block font-hand text-xl md:text-[22px] text-muted-foreground">
          Always a little{" "}
          <span className="relative inline-block">
            work in progress.
            <DoodleUnderline
              color="var(--butter)"
              className="absolute left-0 -bottom-1 w-full h-2"
            />
          </span>
        </p>

        <div className="relative flex items-center gap-4 text-sm text-muted-foreground">
          <a
            href={personal.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
          >
            <FiGithub size={15} /> GitHub
          </a>
          <span className="text-border" aria-hidden="true">
            |
          </span>
          <a
            href={personal.wobbleDoodleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
          >
            <FiBookOpen size={15} /> Wobble Doodle
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
}
